(()=>{var sp=Object.create;var ud=Object.defineProperty;var rp=Object.getOwnPropertyDescriptor;var dp=Object.getOwnPropertyNames;var ip=Object.getPrototypeOf,lp=Object.prototype.hasOwnProperty;var He=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var cp=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of dp(t))!lp.call(e,o)&&o!==n&&ud(e,o,{get:()=>t[o],enumerable:!(a=rp(t,o))||a.enumerable});return e};var la=(e,t,n)=>(n=e!=null?sp(ip(e)):{},cp(t||!e||!e.__esModule?ud(n,"default",{value:e,enumerable:!0}):n,e));var Td=He(W=>{"use strict";var yn=Symbol.for("react.element"),pp=Symbol.for("react.portal"),up=Symbol.for("react.fragment"),hp=Symbol.for("react.strict_mode"),mp=Symbol.for("react.profiler"),fp=Symbol.for("react.provider"),gp=Symbol.for("react.context"),yp=Symbol.for("react.forward_ref"),vp=Symbol.for("react.suspense"),bp=Symbol.for("react.memo"),xp=Symbol.for("react.lazy"),hd=Symbol.iterator;function kp(e){return e===null||typeof e!="object"?null:(e=hd&&e[hd]||e["@@iterator"],typeof e=="function"?e:null)}var gd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yd=Object.assign,vd={};function Bt(e,t,n){this.props=e,this.context=t,this.refs=vd,this.updater=n||gd}Bt.prototype.isReactComponent={};Bt.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Bt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function bd(){}bd.prototype=Bt.prototype;function Do(e,t,n){this.props=e,this.context=t,this.refs=vd,this.updater=n||gd}var Fo=Do.prototype=new bd;Fo.constructor=Do;yd(Fo,Bt.prototype);Fo.isPureReactComponent=!0;var md=Array.isArray,xd=Object.prototype.hasOwnProperty,Ho={current:null},kd={key:!0,ref:!0,__self:!0,__source:!0};function wd(e,t,n){var a,o={},s=null,r=null;if(t!=null)for(a in t.ref!==void 0&&(r=t.ref),t.key!==void 0&&(s=""+t.key),t)xd.call(t,a)&&!kd.hasOwnProperty(a)&&(o[a]=t[a]);var d=arguments.length-2;if(d===1)o.children=n;else if(1<d){for(var i=Array(d),p=0;p<d;p++)i[p]=arguments[p+2];o.children=i}if(e&&e.defaultProps)for(a in d=e.defaultProps,d)o[a]===void 0&&(o[a]=d[a]);return{$$typeof:yn,type:e,key:s,ref:r,props:o,_owner:Ho.current}}function wp(e,t){return{$$typeof:yn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Uo(e){return typeof e=="object"&&e!==null&&e.$$typeof===yn}function Sp(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var fd=/\/+/g;function zo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Sp(""+e.key):t.toString(36)}function pa(e,t,n,a,o){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(s){case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case yn:case pp:r=!0}}if(r)return r=e,o=o(r),e=a===""?"."+zo(r,0):a,md(o)?(n="",e!=null&&(n=e.replace(fd,"$&/")+"/"),pa(o,t,n,"",function(p){return p})):o!=null&&(Uo(o)&&(o=wp(o,n+(!o.key||r&&r.key===o.key?"":(""+o.key).replace(fd,"$&/")+"/")+e)),t.push(o)),1;if(r=0,a=a===""?".":a+":",md(e))for(var d=0;d<e.length;d++){s=e[d];var i=a+zo(s,d);r+=pa(s,t,n,i,o)}else if(i=kp(e),typeof i=="function")for(e=i.call(e),d=0;!(s=e.next()).done;)s=s.value,i=a+zo(s,d++),r+=pa(s,t,n,i,o);else if(s==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return r}function ca(e,t,n){if(e==null)return e;var a=[],o=0;return pa(e,a,"","",function(s){return t.call(n,s,o++)}),a}function Tp(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},ua={transition:null},Pp={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:ua,ReactCurrentOwner:Ho};function Sd(){throw Error("act(...) is not supported in production builds of React.")}W.Children={map:ca,forEach:function(e,t,n){ca(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ca(e,function(){t++}),t},toArray:function(e){return ca(e,function(t){return t})||[]},only:function(e){if(!Uo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};W.Component=Bt;W.Fragment=up;W.Profiler=mp;W.PureComponent=Do;W.StrictMode=hp;W.Suspense=vp;W.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Pp;W.act=Sd;W.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var a=yd({},e.props),o=e.key,s=e.ref,r=e._owner;if(t!=null){if(t.ref!==void 0&&(s=t.ref,r=Ho.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var d=e.type.defaultProps;for(i in t)xd.call(t,i)&&!kd.hasOwnProperty(i)&&(a[i]=t[i]===void 0&&d!==void 0?d[i]:t[i])}var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){d=Array(i);for(var p=0;p<i;p++)d[p]=arguments[p+2];a.children=d}return{$$typeof:yn,type:e.type,key:o,ref:s,props:a,_owner:r}};W.createContext=function(e){return e={$$typeof:gp,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:fp,_context:e},e.Consumer=e};W.createElement=wd;W.createFactory=function(e){var t=wd.bind(null,e);return t.type=e,t};W.createRef=function(){return{current:null}};W.forwardRef=function(e){return{$$typeof:yp,render:e}};W.isValidElement=Uo;W.lazy=function(e){return{$$typeof:xp,_payload:{_status:-1,_result:e},_init:Tp}};W.memo=function(e,t){return{$$typeof:bp,type:e,compare:t===void 0?null:t}};W.startTransition=function(e){var t=ua.transition;ua.transition={};try{e()}finally{ua.transition=t}};W.unstable_act=Sd;W.useCallback=function(e,t){return se.current.useCallback(e,t)};W.useContext=function(e){return se.current.useContext(e)};W.useDebugValue=function(){};W.useDeferredValue=function(e){return se.current.useDeferredValue(e)};W.useEffect=function(e,t){return se.current.useEffect(e,t)};W.useId=function(){return se.current.useId()};W.useImperativeHandle=function(e,t,n){return se.current.useImperativeHandle(e,t,n)};W.useInsertionEffect=function(e,t){return se.current.useInsertionEffect(e,t)};W.useLayoutEffect=function(e,t){return se.current.useLayoutEffect(e,t)};W.useMemo=function(e,t){return se.current.useMemo(e,t)};W.useReducer=function(e,t,n){return se.current.useReducer(e,t,n)};W.useRef=function(e){return se.current.useRef(e)};W.useState=function(e){return se.current.useState(e)};W.useSyncExternalStore=function(e,t,n){return se.current.useSyncExternalStore(e,t,n)};W.useTransition=function(){return se.current.useTransition()};W.version="18.3.1"});var ha=He((rm,Pd)=>{"use strict";Pd.exports=Td()});var Ad=He(j=>{"use strict";function $o(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,o=e[a];if(0<ma(o,t))e[a]=t,e[n]=o,n=a;else break e}}function Ce(e){return e.length===0?null:e[0]}function ga(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,o=e.length,s=o>>>1;a<s;){var r=2*(a+1)-1,d=e[r],i=r+1,p=e[i];if(0>ma(d,n))i<o&&0>ma(p,d)?(e[a]=p,e[i]=n,a=i):(e[a]=d,e[r]=n,a=r);else if(i<o&&0>ma(p,n))e[a]=p,e[i]=n,a=i;else break e}}return t}function ma(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Ed=performance,j.unstable_now=function(){return Ed.now()}):(Vo=Date,Cd=Vo.now(),j.unstable_now=function(){return Vo.now()-Cd});var Ed,Vo,Cd,Ae=[],tt=[],Ep=1,xe=null,ee=3,ya=!1,St=!1,bn=!1,Od=typeof setTimeout=="function"?setTimeout:null,Nd=typeof clearTimeout=="function"?clearTimeout:null,Wd=typeof setImmediate!="undefined"?setImmediate:null;typeof navigator!="undefined"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Ko(e){for(var t=Ce(tt);t!==null;){if(t.callback===null)ga(tt);else if(t.startTime<=e)ga(tt),t.sortIndex=t.expirationTime,$o(Ae,t);else break;t=Ce(tt)}}function Yo(e){if(bn=!1,Ko(e),!St)if(Ce(Ae)!==null)St=!0,Qo(Jo);else{var t=Ce(tt);t!==null&&Xo(Yo,t.startTime-e)}}function Jo(e,t){St=!1,bn&&(bn=!1,Nd(xn),xn=-1),ya=!0;var n=ee;try{for(Ko(t),xe=Ce(Ae);xe!==null&&(!(xe.expirationTime>t)||e&&!jd());){var a=xe.callback;if(typeof a=="function"){xe.callback=null,ee=xe.priorityLevel;var o=a(xe.expirationTime<=t);t=j.unstable_now(),typeof o=="function"?xe.callback=o:xe===Ce(Ae)&&ga(Ae),Ko(t)}else ga(Ae);xe=Ce(Ae)}if(xe!==null)var s=!0;else{var r=Ce(tt);r!==null&&Xo(Yo,r.startTime-t),s=!1}return s}finally{xe=null,ee=n,ya=!1}}var va=!1,fa=null,xn=-1,Md=5,Id=-1;function jd(){return!(j.unstable_now()-Id<Md)}function Go(){if(fa!==null){var e=j.unstable_now();Id=e;var t=!0;try{t=fa(!0,e)}finally{t?vn():(va=!1,fa=null)}}else va=!1}var vn;typeof Wd=="function"?vn=function(){Wd(Go)}:typeof MessageChannel!="undefined"?(qo=new MessageChannel,Rd=qo.port2,qo.port1.onmessage=Go,vn=function(){Rd.postMessage(null)}):vn=function(){Od(Go,0)};var qo,Rd;function Qo(e){fa=e,va||(va=!0,vn())}function Xo(e,t){xn=Od(function(){e(j.unstable_now())},t)}j.unstable_IdlePriority=5;j.unstable_ImmediatePriority=1;j.unstable_LowPriority=4;j.unstable_NormalPriority=3;j.unstable_Profiling=null;j.unstable_UserBlockingPriority=2;j.unstable_cancelCallback=function(e){e.callback=null};j.unstable_continueExecution=function(){St||ya||(St=!0,Qo(Jo))};j.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Md=0<e?Math.floor(1e3/e):5};j.unstable_getCurrentPriorityLevel=function(){return ee};j.unstable_getFirstCallbackNode=function(){return Ce(Ae)};j.unstable_next=function(e){switch(ee){case 1:case 2:case 3:var t=3;break;default:t=ee}var n=ee;ee=t;try{return e()}finally{ee=n}};j.unstable_pauseExecution=function(){};j.unstable_requestPaint=function(){};j.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=ee;ee=e;try{return t()}finally{ee=n}};j.unstable_scheduleCallback=function(e,t,n){var a=j.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=n+o,e={id:Ep++,callback:t,priorityLevel:e,startTime:n,expirationTime:o,sortIndex:-1},n>a?(e.sortIndex=n,$o(tt,e),Ce(Ae)===null&&e===Ce(tt)&&(bn?(Nd(xn),xn=-1):bn=!0,Xo(Yo,n-a))):(e.sortIndex=o,$o(Ae,e),St||ya||(St=!0,Qo(Jo))),e};j.unstable_shouldYield=jd;j.unstable_wrapCallback=function(e){var t=ee;return function(){var n=ee;ee=t;try{return e.apply(this,arguments)}finally{ee=n}}}});var Ld=He((im,_d)=>{"use strict";_d.exports=Ad()});var Fc=He(be=>{"use strict";var Cp=ha(),ye=Ld();function v(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Vi=new Set,Hn={};function _t(e,t){sn(e,t),sn(e+"Capture",t)}function sn(e,t){for(Hn[e]=t,e=0;e<t.length;e++)Vi.add(t[e])}var Ke=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),ks=Object.prototype.hasOwnProperty,Wp=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Bd={},zd={};function Rp(e){return ks.call(zd,e)?!0:ks.call(Bd,e)?!1:Wp.test(e)?zd[e]=!0:(Bd[e]=!0,!1)}function Op(e,t,n,a){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return a?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Np(e,t,n,a){if(t===null||typeof t=="undefined"||Op(e,t,n,a))return!0;if(a)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ie(e,t,n,a,o,s,r){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=a,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=s,this.removeEmptyString=r}var X={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){X[e]=new ie(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];X[t]=new ie(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){X[e]=new ie(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){X[e]=new ie(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){X[e]=new ie(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){X[e]=new ie(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){X[e]=new ie(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){X[e]=new ie(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){X[e]=new ie(e,5,!1,e.toLowerCase(),null,!1,!1)});var hr=/[\-:]([a-z])/g;function mr(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(hr,mr);X[t]=new ie(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(hr,mr);X[t]=new ie(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(hr,mr);X[t]=new ie(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){X[e]=new ie(e,1,!1,e.toLowerCase(),null,!1,!1)});X.xlinkHref=new ie("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){X[e]=new ie(e,1,!1,e.toLowerCase(),null,!0,!0)});function fr(e,t,n,a){var o=X.hasOwnProperty(t)?X[t]:null;(o!==null?o.type!==0:a||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Np(t,n,o,a)&&(n=null),a||o===null?Rp(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,a=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,a?e.setAttributeNS(a,t,n):e.setAttribute(t,n))))}var Xe=Cp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ba=Symbol.for("react.element"),Ft=Symbol.for("react.portal"),Ht=Symbol.for("react.fragment"),gr=Symbol.for("react.strict_mode"),ws=Symbol.for("react.profiler"),Gi=Symbol.for("react.provider"),qi=Symbol.for("react.context"),yr=Symbol.for("react.forward_ref"),Ss=Symbol.for("react.suspense"),Ts=Symbol.for("react.suspense_list"),vr=Symbol.for("react.memo"),at=Symbol.for("react.lazy"),$i=Symbol.for("react.offscreen"),Dd=Symbol.iterator;function kn(e){return e===null||typeof e!="object"?null:(e=Dd&&e[Dd]||e["@@iterator"],typeof e=="function"?e:null)}var F=Object.assign,Zo;function Rn(e){if(Zo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Zo=t&&t[1]||""}return`
`+Zo+e}var es=!1;function ts(e,t){if(!e||es)return"";es=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var a=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){a=p}e.call(t.prototype)}else{try{throw Error()}catch(p){a=p}e()}}catch(p){if(p&&a&&typeof p.stack=="string"){for(var o=p.stack.split(`
`),s=a.stack.split(`
`),r=o.length-1,d=s.length-1;1<=r&&0<=d&&o[r]!==s[d];)d--;for(;1<=r&&0<=d;r--,d--)if(o[r]!==s[d]){if(r!==1||d!==1)do if(r--,d--,0>d||o[r]!==s[d]){var i=`
`+o[r].replace(" at new "," at ");return e.displayName&&i.includes("<anonymous>")&&(i=i.replace("<anonymous>",e.displayName)),i}while(1<=r&&0<=d);break}}}finally{es=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Rn(e):""}function Mp(e){switch(e.tag){case 5:return Rn(e.type);case 16:return Rn("Lazy");case 13:return Rn("Suspense");case 19:return Rn("SuspenseList");case 0:case 2:case 15:return e=ts(e.type,!1),e;case 11:return e=ts(e.type.render,!1),e;case 1:return e=ts(e.type,!0),e;default:return""}}function Ps(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ht:return"Fragment";case Ft:return"Portal";case ws:return"Profiler";case gr:return"StrictMode";case Ss:return"Suspense";case Ts:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case qi:return(e.displayName||"Context")+".Consumer";case Gi:return(e._context.displayName||"Context")+".Provider";case yr:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case vr:return t=e.displayName||null,t!==null?t:Ps(e.type)||"Memo";case at:t=e._payload,e=e._init;try{return Ps(e(t))}catch{}}return null}function Ip(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ps(t);case 8:return t===gr?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function yt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ki(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function jp(e){var t=Ki(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),a=""+e[t];if(!e.hasOwnProperty(t)&&typeof n!="undefined"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,s=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function xa(e){e._valueTracker||(e._valueTracker=jp(e))}function Yi(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=Ki(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Ka(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch{return e.body}}function Es(e,t){var n=t.checked;return F({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n!=null?n:e._wrapperState.initialChecked})}function Fd(e,t){var n=t.defaultValue==null?"":t.defaultValue,a=t.checked!=null?t.checked:t.defaultChecked;n=yt(t.value!=null?t.value:n),e._wrapperState={initialChecked:a,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ji(e,t){t=t.checked,t!=null&&fr(e,"checked",t,!1)}function Cs(e,t){Ji(e,t);var n=yt(t.value),a=t.type;if(n!=null)a==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(a==="submit"||a==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Ws(e,t.type,n):t.hasOwnProperty("defaultValue")&&Ws(e,t.type,yt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Hd(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var a=t.type;if(!(a!=="submit"&&a!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function Ws(e,t,n){(t!=="number"||Ka(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var On=Array.isArray;function Zt(e,t,n,a){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&a&&(e[n].defaultSelected=!0)}else{for(n=""+yt(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,a&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Rs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(v(91));return F({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ud(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(v(92));if(On(n)){if(1<n.length)throw Error(v(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:yt(n)}}function Qi(e,t){var n=yt(t.value),a=yt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),a!=null&&(e.defaultValue=""+a)}function Vd(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Xi(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Os(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Xi(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var ka,Zi=(function(e){return typeof MSApp!="undefined"&&MSApp.execUnsafeLocalFunction?function(t,n,a,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,a,o)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(ka=ka||document.createElement("div"),ka.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=ka.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Un(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var In={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ap=["Webkit","ms","Moz","O"];Object.keys(In).forEach(function(e){Ap.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),In[t]=In[e]})});function el(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||In.hasOwnProperty(e)&&In[e]?(""+t).trim():t+"px"}function tl(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var a=n.indexOf("--")===0,o=el(n,t[n],a);n==="float"&&(n="cssFloat"),a?e.setProperty(n,o):e[n]=o}}var _p=F({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ns(e,t){if(t){if(_p[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(v(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(v(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(v(61))}if(t.style!=null&&typeof t.style!="object")throw Error(v(62))}}function Ms(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Is=null;function br(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var js=null,en=null,tn=null;function Gd(e){if(e=da(e)){if(typeof js!="function")throw Error(v(280));var t=e.stateNode;t&&(t=So(t),js(e.stateNode,e.type,t))}}function nl(e){en?tn?tn.push(e):tn=[e]:en=e}function al(){if(en){var e=en,t=tn;if(tn=en=null,Gd(e),t)for(e=0;e<t.length;e++)Gd(t[e])}}function ol(e,t){return e(t)}function sl(){}var ns=!1;function rl(e,t,n){if(ns)return e(t,n);ns=!0;try{return ol(e,t,n)}finally{ns=!1,(en!==null||tn!==null)&&(sl(),al())}}function Vn(e,t){var n=e.stateNode;if(n===null)return null;var a=So(n);if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(v(231,t,typeof n));return n}var As=!1;if(Ke)try{zt={},Object.defineProperty(zt,"passive",{get:function(){As=!0}}),window.addEventListener("test",zt,zt),window.removeEventListener("test",zt,zt)}catch{As=!1}var zt;function Lp(e,t,n,a,o,s,r,d,i){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(m){this.onError(m)}}var jn=!1,Ya=null,Ja=!1,_s=null,Bp={onError:function(e){jn=!0,Ya=e}};function zp(e,t,n,a,o,s,r,d,i){jn=!1,Ya=null,Lp.apply(Bp,arguments)}function Dp(e,t,n,a,o,s,r,d,i){if(zp.apply(this,arguments),jn){if(jn){var p=Ya;jn=!1,Ya=null}else throw Error(v(198));Ja||(Ja=!0,_s=p)}}function Lt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function dl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function qd(e){if(Lt(e)!==e)throw Error(v(188))}function Fp(e){var t=e.alternate;if(!t){if(t=Lt(e),t===null)throw Error(v(188));return t!==e?null:e}for(var n=e,a=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if(a=o.return,a!==null){n=a;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return qd(o),e;if(s===a)return qd(o),t;s=s.sibling}throw Error(v(188))}if(n.return!==a.return)n=o,a=s;else{for(var r=!1,d=o.child;d;){if(d===n){r=!0,n=o,a=s;break}if(d===a){r=!0,a=o,n=s;break}d=d.sibling}if(!r){for(d=s.child;d;){if(d===n){r=!0,n=s,a=o;break}if(d===a){r=!0,a=s,n=o;break}d=d.sibling}if(!r)throw Error(v(189))}}if(n.alternate!==a)throw Error(v(190))}if(n.tag!==3)throw Error(v(188));return n.stateNode.current===n?e:t}function il(e){return e=Fp(e),e!==null?ll(e):null}function ll(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ll(e);if(t!==null)return t;e=e.sibling}return null}var cl=ye.unstable_scheduleCallback,$d=ye.unstable_cancelCallback,Hp=ye.unstable_shouldYield,Up=ye.unstable_requestPaint,U=ye.unstable_now,Vp=ye.unstable_getCurrentPriorityLevel,xr=ye.unstable_ImmediatePriority,pl=ye.unstable_UserBlockingPriority,Qa=ye.unstable_NormalPriority,Gp=ye.unstable_LowPriority,ul=ye.unstable_IdlePriority,bo=null,ze=null;function qp(e){if(ze&&typeof ze.onCommitFiberRoot=="function")try{ze.onCommitFiberRoot(bo,e,void 0,(e.current.flags&128)===128)}catch{}}var Me=Math.clz32?Math.clz32:Yp,$p=Math.log,Kp=Math.LN2;function Yp(e){return e>>>=0,e===0?32:31-($p(e)/Kp|0)|0}var wa=64,Sa=4194304;function Nn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Xa(e,t){var n=e.pendingLanes;if(n===0)return 0;var a=0,o=e.suspendedLanes,s=e.pingedLanes,r=n&268435455;if(r!==0){var d=r&~o;d!==0?a=Nn(d):(s&=r,s!==0&&(a=Nn(s)))}else r=n&~o,r!==0?a=Nn(r):s!==0&&(a=Nn(s));if(a===0)return 0;if(t!==0&&t!==a&&(t&o)===0&&(o=a&-a,s=t&-t,o>=s||o===16&&(s&4194240)!==0))return t;if((a&4)!==0&&(a|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=a;0<t;)n=31-Me(t),o=1<<n,a|=e[n],t&=~o;return a}function Jp(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qp(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,o=e.expirationTimes,s=e.pendingLanes;0<s;){var r=31-Me(s),d=1<<r,i=o[r];i===-1?((d&n)===0||(d&a)!==0)&&(o[r]=Jp(d,t)):i<=t&&(e.expiredLanes|=d),s&=~d}}function Ls(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function hl(){var e=wa;return wa<<=1,(wa&4194240)===0&&(wa=64),e}function as(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function sa(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Me(t),e[t]=n}function Xp(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var a=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Me(n),s=1<<o;t[o]=0,a[o]=-1,e[o]=-1,n&=~s}}function kr(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Me(n),o=1<<a;o&t|e[a]&t&&(e[a]|=t),n&=~o}}var M=0;function ml(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var fl,wr,gl,yl,vl,Bs=!1,Ta=[],lt=null,ct=null,pt=null,Gn=new Map,qn=new Map,st=[],Zp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kd(e,t){switch(e){case"focusin":case"focusout":lt=null;break;case"dragenter":case"dragleave":ct=null;break;case"mouseover":case"mouseout":pt=null;break;case"pointerover":case"pointerout":Gn.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":qn.delete(t.pointerId)}}function wn(e,t,n,a,o,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:s,targetContainers:[o]},t!==null&&(t=da(t),t!==null&&wr(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function eu(e,t,n,a,o){switch(t){case"focusin":return lt=wn(lt,e,t,n,a,o),!0;case"dragenter":return ct=wn(ct,e,t,n,a,o),!0;case"mouseover":return pt=wn(pt,e,t,n,a,o),!0;case"pointerover":var s=o.pointerId;return Gn.set(s,wn(Gn.get(s)||null,e,t,n,a,o)),!0;case"gotpointercapture":return s=o.pointerId,qn.set(s,wn(qn.get(s)||null,e,t,n,a,o)),!0}return!1}function bl(e){var t=Et(e.target);if(t!==null){var n=Lt(t);if(n!==null){if(t=n.tag,t===13){if(t=dl(n),t!==null){e.blockedOn=t,vl(e.priority,function(){gl(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ba(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=zs(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Is=a,n.target.dispatchEvent(a),Is=null}else return t=da(n),t!==null&&wr(t),e.blockedOn=n,!1;t.shift()}return!0}function Yd(e,t,n){Ba(e)&&n.delete(t)}function tu(){Bs=!1,lt!==null&&Ba(lt)&&(lt=null),ct!==null&&Ba(ct)&&(ct=null),pt!==null&&Ba(pt)&&(pt=null),Gn.forEach(Yd),qn.forEach(Yd)}function Sn(e,t){e.blockedOn===t&&(e.blockedOn=null,Bs||(Bs=!0,ye.unstable_scheduleCallback(ye.unstable_NormalPriority,tu)))}function $n(e){function t(o){return Sn(o,e)}if(0<Ta.length){Sn(Ta[0],e);for(var n=1;n<Ta.length;n++){var a=Ta[n];a.blockedOn===e&&(a.blockedOn=null)}}for(lt!==null&&Sn(lt,e),ct!==null&&Sn(ct,e),pt!==null&&Sn(pt,e),Gn.forEach(t),qn.forEach(t),n=0;n<st.length;n++)a=st[n],a.blockedOn===e&&(a.blockedOn=null);for(;0<st.length&&(n=st[0],n.blockedOn===null);)bl(n),n.blockedOn===null&&st.shift()}var nn=Xe.ReactCurrentBatchConfig,Za=!0;function nu(e,t,n,a){var o=M,s=nn.transition;nn.transition=null;try{M=1,Sr(e,t,n,a)}finally{M=o,nn.transition=s}}function au(e,t,n,a){var o=M,s=nn.transition;nn.transition=null;try{M=4,Sr(e,t,n,a)}finally{M=o,nn.transition=s}}function Sr(e,t,n,a){if(Za){var o=zs(e,t,n,a);if(o===null)cs(e,t,a,eo,n),Kd(e,a);else if(eu(o,e,t,n,a))a.stopPropagation();else if(Kd(e,a),t&4&&-1<Zp.indexOf(e)){for(;o!==null;){var s=da(o);if(s!==null&&fl(s),s=zs(e,t,n,a),s===null&&cs(e,t,a,eo,n),s===o)break;o=s}o!==null&&a.stopPropagation()}else cs(e,t,a,null,n)}}var eo=null;function zs(e,t,n,a){if(eo=null,e=br(a),e=Et(e),e!==null)if(t=Lt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=dl(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return eo=e,null}function xl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Vp()){case xr:return 1;case pl:return 4;case Qa:case Gp:return 16;case ul:return 536870912;default:return 16}default:return 16}}var dt=null,Tr=null,za=null;function kl(){if(za)return za;var e,t=Tr,n=t.length,a,o="value"in dt?dt.value:dt.textContent,s=o.length;for(e=0;e<n&&t[e]===o[e];e++);var r=n-e;for(a=1;a<=r&&t[n-a]===o[s-a];a++);return za=o.slice(e,1<a?1-a:void 0)}function Da(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pa(){return!0}function Jd(){return!1}function ve(e){function t(n,a,o,s,r){this._reactName=n,this._targetInst=o,this.type=a,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(n=e[d],this[d]=n?n(s):s[d]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Pa:Jd,this.isPropagationStopped=Jd,this}return F(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Pa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Pa)},persist:function(){},isPersistent:Pa}),t}var hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pr=ve(hn),ra=F({},hn,{view:0,detail:0}),ou=ve(ra),os,ss,Tn,xo=F({},ra,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Er,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Tn&&(Tn&&e.type==="mousemove"?(os=e.screenX-Tn.screenX,ss=e.screenY-Tn.screenY):ss=os=0,Tn=e),os)},movementY:function(e){return"movementY"in e?e.movementY:ss}}),Qd=ve(xo),su=F({},xo,{dataTransfer:0}),ru=ve(su),du=F({},ra,{relatedTarget:0}),rs=ve(du),iu=F({},hn,{animationName:0,elapsedTime:0,pseudoElement:0}),lu=ve(iu),cu=F({},hn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),pu=ve(cu),uu=F({},hn,{data:0}),Xd=ve(uu),hu={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mu={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fu={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gu(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fu[e])?!!t[e]:!1}function Er(){return gu}var yu=F({},ra,{key:function(e){if(e.key){var t=hu[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Da(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mu[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Er,charCode:function(e){return e.type==="keypress"?Da(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Da(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vu=ve(yu),bu=F({},xo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Zd=ve(bu),xu=F({},ra,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Er}),ku=ve(xu),wu=F({},hn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Su=ve(wu),Tu=F({},xo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Pu=ve(Tu),Eu=[9,13,27,32],Cr=Ke&&"CompositionEvent"in window,An=null;Ke&&"documentMode"in document&&(An=document.documentMode);var Cu=Ke&&"TextEvent"in window&&!An,wl=Ke&&(!Cr||An&&8<An&&11>=An),ei=" ",ti=!1;function Sl(e,t){switch(e){case"keyup":return Eu.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ut=!1;function Wu(e,t){switch(e){case"compositionend":return Tl(t);case"keypress":return t.which!==32?null:(ti=!0,ei);case"textInput":return e=t.data,e===ei&&ti?null:e;default:return null}}function Ru(e,t){if(Ut)return e==="compositionend"||!Cr&&Sl(e,t)?(e=kl(),za=Tr=dt=null,Ut=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return wl&&t.locale!=="ko"?null:t.data;default:return null}}var Ou={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ni(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ou[e.type]:t==="textarea"}function Pl(e,t,n,a){nl(a),t=to(t,"onChange"),0<t.length&&(n=new Pr("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var _n=null,Kn=null;function Nu(e){_l(e,0)}function ko(e){var t=qt(e);if(Yi(t))return e}function Mu(e,t){if(e==="change")return t}var El=!1;Ke&&(Ke?(Ca="oninput"in document,Ca||(ds=document.createElement("div"),ds.setAttribute("oninput","return;"),Ca=typeof ds.oninput=="function"),Ea=Ca):Ea=!1,El=Ea&&(!document.documentMode||9<document.documentMode));var Ea,Ca,ds;function ai(){_n&&(_n.detachEvent("onpropertychange",Cl),Kn=_n=null)}function Cl(e){if(e.propertyName==="value"&&ko(Kn)){var t=[];Pl(t,Kn,e,br(e)),rl(Nu,t)}}function Iu(e,t,n){e==="focusin"?(ai(),_n=t,Kn=n,_n.attachEvent("onpropertychange",Cl)):e==="focusout"&&ai()}function ju(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ko(Kn)}function Au(e,t){if(e==="click")return ko(t)}function _u(e,t){if(e==="input"||e==="change")return ko(t)}function Lu(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var je=typeof Object.is=="function"?Object.is:Lu;function Yn(e,t){if(je(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var o=n[a];if(!ks.call(t,o)||!je(e[o],t[o]))return!1}return!0}function oi(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function si(e,t){var n=oi(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=oi(n)}}function Wl(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Wl(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Rl(){for(var e=window,t=Ka();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ka(e.document)}return t}function Wr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Bu(e){var t=Rl(),n=e.focusedElem,a=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Wl(n.ownerDocument.documentElement,n)){if(a!==null&&Wr(n)){if(t=a.start,e=a.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,s=Math.min(a.start,o);a=a.end===void 0?s:Math.min(a.end,o),!e.extend&&s>a&&(o=a,a=s,s=o),o=si(n,s);var r=si(n,a);o&&r&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==r.node||e.focusOffset!==r.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),s>a?(e.addRange(t),e.extend(r.node,r.offset)):(t.setEnd(r.node,r.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var zu=Ke&&"documentMode"in document&&11>=document.documentMode,Vt=null,Ds=null,Ln=null,Fs=!1;function ri(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fs||Vt==null||Vt!==Ka(a)||(a=Vt,"selectionStart"in a&&Wr(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ln&&Yn(Ln,a)||(Ln=a,a=to(Ds,"onSelect"),0<a.length&&(t=new Pr("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=Vt)))}function Wa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Gt={animationend:Wa("Animation","AnimationEnd"),animationiteration:Wa("Animation","AnimationIteration"),animationstart:Wa("Animation","AnimationStart"),transitionend:Wa("Transition","TransitionEnd")},is={},Ol={};Ke&&(Ol=document.createElement("div").style,"AnimationEvent"in window||(delete Gt.animationend.animation,delete Gt.animationiteration.animation,delete Gt.animationstart.animation),"TransitionEvent"in window||delete Gt.transitionend.transition);function wo(e){if(is[e])return is[e];if(!Gt[e])return e;var t=Gt[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ol)return is[e]=t[n];return e}var Nl=wo("animationend"),Ml=wo("animationiteration"),Il=wo("animationstart"),jl=wo("transitionend"),Al=new Map,di="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function bt(e,t){Al.set(e,t),_t(t,[e])}for(Ra=0;Ra<di.length;Ra++)Oa=di[Ra],ii=Oa.toLowerCase(),li=Oa[0].toUpperCase()+Oa.slice(1),bt(ii,"on"+li);var Oa,ii,li,Ra;bt(Nl,"onAnimationEnd");bt(Ml,"onAnimationIteration");bt(Il,"onAnimationStart");bt("dblclick","onDoubleClick");bt("focusin","onFocus");bt("focusout","onBlur");bt(jl,"onTransitionEnd");sn("onMouseEnter",["mouseout","mouseover"]);sn("onMouseLeave",["mouseout","mouseover"]);sn("onPointerEnter",["pointerout","pointerover"]);sn("onPointerLeave",["pointerout","pointerover"]);_t("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_t("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_t("onBeforeInput",["compositionend","keypress","textInput","paste"]);_t("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_t("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_t("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Mn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Du=new Set("cancel close invalid load scroll toggle".split(" ").concat(Mn));function ci(e,t,n){var a=e.type||"unknown-event";e.currentTarget=n,Dp(a,t,void 0,e),e.currentTarget=null}function _l(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],o=a.event;a=a.listeners;e:{var s=void 0;if(t)for(var r=a.length-1;0<=r;r--){var d=a[r],i=d.instance,p=d.currentTarget;if(d=d.listener,i!==s&&o.isPropagationStopped())break e;ci(o,d,p),s=i}else for(r=0;r<a.length;r++){if(d=a[r],i=d.instance,p=d.currentTarget,d=d.listener,i!==s&&o.isPropagationStopped())break e;ci(o,d,p),s=i}}}if(Ja)throw e=_s,Ja=!1,_s=null,e}function _(e,t){var n=t[qs];n===void 0&&(n=t[qs]=new Set);var a=e+"__bubble";n.has(a)||(Ll(t,e,2,!1),n.add(a))}function ls(e,t,n){var a=0;t&&(a|=4),Ll(n,e,a,t)}var Na="_reactListening"+Math.random().toString(36).slice(2);function Jn(e){if(!e[Na]){e[Na]=!0,Vi.forEach(function(n){n!=="selectionchange"&&(Du.has(n)||ls(n,!1,e),ls(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Na]||(t[Na]=!0,ls("selectionchange",!1,t))}}function Ll(e,t,n,a){switch(xl(t)){case 1:var o=nu;break;case 4:o=au;break;default:o=Sr}n=o.bind(null,t,n,e),o=void 0,!As||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),a?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function cs(e,t,n,a,o){var s=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var d=a.stateNode.containerInfo;if(d===o||d.nodeType===8&&d.parentNode===o)break;if(r===4)for(r=a.return;r!==null;){var i=r.tag;if((i===3||i===4)&&(i=r.stateNode.containerInfo,i===o||i.nodeType===8&&i.parentNode===o))return;r=r.return}for(;d!==null;){if(r=Et(d),r===null)return;if(i=r.tag,i===5||i===6){a=s=r;continue e}d=d.parentNode}}a=a.return}rl(function(){var p=s,m=br(n),f=[];e:{var g=Al.get(e);if(g!==void 0){var y=Pr,k=e;switch(e){case"keypress":if(Da(n)===0)break e;case"keydown":case"keyup":y=vu;break;case"focusin":k="focus",y=rs;break;case"focusout":k="blur",y=rs;break;case"beforeblur":case"afterblur":y=rs;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=Qd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=ru;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=ku;break;case Nl:case Ml:case Il:y=lu;break;case jl:y=Su;break;case"scroll":y=ou;break;case"wheel":y=Pu;break;case"copy":case"cut":case"paste":y=pu;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Zd}var w=(t&4)!==0,R=!w&&e==="scroll",c=w?g!==null?g+"Capture":null:g;w=[];for(var l=p,u;l!==null;){u=l;var b=u.stateNode;if(u.tag===5&&b!==null&&(u=b,c!==null&&(b=Vn(l,c),b!=null&&w.push(Qn(l,b,u)))),R)break;l=l.return}0<w.length&&(g=new y(g,k,null,n,m),f.push({event:g,listeners:w}))}}if((t&7)===0){e:{if(g=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",g&&n!==Is&&(k=n.relatedTarget||n.fromElement)&&(Et(k)||k[Ye]))break e;if((y||g)&&(g=m.window===m?m:(g=m.ownerDocument)?g.defaultView||g.parentWindow:window,y?(k=n.relatedTarget||n.toElement,y=p,k=k?Et(k):null,k!==null&&(R=Lt(k),k!==R||k.tag!==5&&k.tag!==6)&&(k=null)):(y=null,k=p),y!==k)){if(w=Qd,b="onMouseLeave",c="onMouseEnter",l="mouse",(e==="pointerout"||e==="pointerover")&&(w=Zd,b="onPointerLeave",c="onPointerEnter",l="pointer"),R=y==null?g:qt(y),u=k==null?g:qt(k),g=new w(b,l+"leave",y,n,m),g.target=R,g.relatedTarget=u,b=null,Et(m)===p&&(w=new w(c,l+"enter",k,n,m),w.target=u,w.relatedTarget=R,b=w),R=b,y&&k)t:{for(w=y,c=k,l=0,u=w;u;u=Dt(u))l++;for(u=0,b=c;b;b=Dt(b))u++;for(;0<l-u;)w=Dt(w),l--;for(;0<u-l;)c=Dt(c),u--;for(;l--;){if(w===c||c!==null&&w===c.alternate)break t;w=Dt(w),c=Dt(c)}w=null}else w=null;y!==null&&pi(f,g,y,w,!1),k!==null&&R!==null&&pi(f,R,k,w,!0)}}e:{if(g=p?qt(p):window,y=g.nodeName&&g.nodeName.toLowerCase(),y==="select"||y==="input"&&g.type==="file")var P=Mu;else if(ni(g))if(El)P=_u;else{P=ju;var x=Iu}else(y=g.nodeName)&&y.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(P=Au);if(P&&(P=P(e,p))){Pl(f,P,n,m);break e}x&&x(e,g,p),e==="focusout"&&(x=g._wrapperState)&&x.controlled&&g.type==="number"&&Ws(g,"number",g.value)}switch(x=p?qt(p):window,e){case"focusin":(ni(x)||x.contentEditable==="true")&&(Vt=x,Ds=p,Ln=null);break;case"focusout":Ln=Ds=Vt=null;break;case"mousedown":Fs=!0;break;case"contextmenu":case"mouseup":case"dragend":Fs=!1,ri(f,n,m);break;case"selectionchange":if(zu)break;case"keydown":case"keyup":ri(f,n,m)}var T;if(Cr)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Ut?Sl(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(wl&&n.locale!=="ko"&&(Ut||E!=="onCompositionStart"?E==="onCompositionEnd"&&Ut&&(T=kl()):(dt=m,Tr="value"in dt?dt.value:dt.textContent,Ut=!0)),x=to(p,E),0<x.length&&(E=new Xd(E,e,null,n,m),f.push({event:E,listeners:x}),T?E.data=T:(T=Tl(n),T!==null&&(E.data=T)))),(T=Cu?Wu(e,n):Ru(e,n))&&(p=to(p,"onBeforeInput"),0<p.length&&(m=new Xd("onBeforeInput","beforeinput",null,n,m),f.push({event:m,listeners:p}),m.data=T))}_l(f,t)})}function Qn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function to(e,t){for(var n=t+"Capture",a=[];e!==null;){var o=e,s=o.stateNode;o.tag===5&&s!==null&&(o=s,s=Vn(e,n),s!=null&&a.unshift(Qn(e,s,o)),s=Vn(e,t),s!=null&&a.push(Qn(e,s,o))),e=e.return}return a}function Dt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function pi(e,t,n,a,o){for(var s=t._reactName,r=[];n!==null&&n!==a;){var d=n,i=d.alternate,p=d.stateNode;if(i!==null&&i===a)break;d.tag===5&&p!==null&&(d=p,o?(i=Vn(n,s),i!=null&&r.unshift(Qn(n,i,d))):o||(i=Vn(n,s),i!=null&&r.push(Qn(n,i,d)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var Fu=/\r\n?/g,Hu=/\u0000|\uFFFD/g;function ui(e){return(typeof e=="string"?e:""+e).replace(Fu,`
`).replace(Hu,"")}function Ma(e,t,n){if(t=ui(t),ui(e)!==t&&n)throw Error(v(425))}function no(){}var Hs=null,Us=null;function Vs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Gs=typeof setTimeout=="function"?setTimeout:void 0,Uu=typeof clearTimeout=="function"?clearTimeout:void 0,hi=typeof Promise=="function"?Promise:void 0,Vu=typeof queueMicrotask=="function"?queueMicrotask:typeof hi!="undefined"?function(e){return hi.resolve(null).then(e).catch(Gu)}:Gs;function Gu(e){setTimeout(function(){throw e})}function ps(e,t){var n=t,a=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(a===0){e.removeChild(o),$n(t);return}a--}else n!=="$"&&n!=="$?"&&n!=="$!"||a++;n=o}while(n);$n(t)}function ut(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function mi(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var mn=Math.random().toString(36).slice(2),Be="__reactFiber$"+mn,Xn="__reactProps$"+mn,Ye="__reactContainer$"+mn,qs="__reactEvents$"+mn,qu="__reactListeners$"+mn,$u="__reactHandles$"+mn;function Et(e){var t=e[Be];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Ye]||n[Be]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=mi(e);e!==null;){if(n=e[Be])return n;e=mi(e)}return t}e=n,n=e.parentNode}return null}function da(e){return e=e[Be]||e[Ye],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function qt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(v(33))}function So(e){return e[Xn]||null}var $s=[],$t=-1;function xt(e){return{current:e}}function L(e){0>$t||(e.current=$s[$t],$s[$t]=null,$t--)}function A(e,t){$t++,$s[$t]=e.current,e.current=t}var vt={},oe=xt(vt),pe=xt(!1),Nt=vt;function rn(e,t){var n=e.type.contextTypes;if(!n)return vt;var a=e.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===t)return a.__reactInternalMemoizedMaskedChildContext;var o={},s;for(s in n)o[s]=t[s];return a&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function ue(e){return e=e.childContextTypes,e!=null}function ao(){L(pe),L(oe)}function fi(e,t,n){if(oe.current!==vt)throw Error(v(168));A(oe,t),A(pe,n)}function Bl(e,t,n){var a=e.stateNode;if(t=t.childContextTypes,typeof a.getChildContext!="function")return n;a=a.getChildContext();for(var o in a)if(!(o in t))throw Error(v(108,Ip(e)||"Unknown",o));return F({},n,a)}function oo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||vt,Nt=oe.current,A(oe,e),A(pe,pe.current),!0}function gi(e,t,n){var a=e.stateNode;if(!a)throw Error(v(169));n?(e=Bl(e,t,Nt),a.__reactInternalMemoizedMergedChildContext=e,L(pe),L(oe),A(oe,e)):L(pe),A(pe,n)}var Ve=null,To=!1,us=!1;function zl(e){Ve===null?Ve=[e]:Ve.push(e)}function Ku(e){To=!0,zl(e)}function kt(){if(!us&&Ve!==null){us=!0;var e=0,t=M;try{var n=Ve;for(M=1;e<n.length;e++){var a=n[e];do a=a(!0);while(a!==null)}Ve=null,To=!1}catch(o){throw Ve!==null&&(Ve=Ve.slice(e+1)),cl(xr,kt),o}finally{M=t,us=!1}}return null}var Kt=[],Yt=0,so=null,ro=0,ke=[],we=0,Mt=null,Ge=1,qe="";function Tt(e,t){Kt[Yt++]=ro,Kt[Yt++]=so,so=e,ro=t}function Dl(e,t,n){ke[we++]=Ge,ke[we++]=qe,ke[we++]=Mt,Mt=e;var a=Ge;e=qe;var o=32-Me(a)-1;a&=~(1<<o),n+=1;var s=32-Me(t)+o;if(30<s){var r=o-o%5;s=(a&(1<<r)-1).toString(32),a>>=r,o-=r,Ge=1<<32-Me(t)+o|n<<o|a,qe=s+e}else Ge=1<<s|n<<o|a,qe=e}function Rr(e){e.return!==null&&(Tt(e,1),Dl(e,1,0))}function Or(e){for(;e===so;)so=Kt[--Yt],Kt[Yt]=null,ro=Kt[--Yt],Kt[Yt]=null;for(;e===Mt;)Mt=ke[--we],ke[we]=null,qe=ke[--we],ke[we]=null,Ge=ke[--we],ke[we]=null}var ge=null,fe=null,B=!1,Ne=null;function Fl(e,t){var n=Se(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function yi(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ge=e,fe=ut(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ge=e,fe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Mt!==null?{id:Ge,overflow:qe}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Se(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ge=e,fe=null,!0):!1;default:return!1}}function Ks(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ys(e){if(B){var t=fe;if(t){var n=t;if(!yi(e,t)){if(Ks(e))throw Error(v(418));t=ut(n.nextSibling);var a=ge;t&&yi(e,t)?Fl(a,n):(e.flags=e.flags&-4097|2,B=!1,ge=e)}}else{if(Ks(e))throw Error(v(418));e.flags=e.flags&-4097|2,B=!1,ge=e}}}function vi(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ge=e}function Ia(e){if(e!==ge)return!1;if(!B)return vi(e),B=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Vs(e.type,e.memoizedProps)),t&&(t=fe)){if(Ks(e))throw Hl(),Error(v(418));for(;t;)Fl(e,t),t=ut(t.nextSibling)}if(vi(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(v(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){fe=ut(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}fe=null}}else fe=ge?ut(e.stateNode.nextSibling):null;return!0}function Hl(){for(var e=fe;e;)e=ut(e.nextSibling)}function dn(){fe=ge=null,B=!1}function Nr(e){Ne===null?Ne=[e]:Ne.push(e)}var Yu=Xe.ReactCurrentBatchConfig;function Pn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(v(309));var a=n.stateNode}if(!a)throw Error(v(147,e));var o=a,s=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===s?t.ref:(t=function(r){var d=o.refs;r===null?delete d[s]:d[s]=r},t._stringRef=s,t)}if(typeof e!="string")throw Error(v(284));if(!n._owner)throw Error(v(290,e))}return e}function ja(e,t){throw e=Object.prototype.toString.call(t),Error(v(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function bi(e){var t=e._init;return t(e._payload)}function Ul(e){function t(c,l){if(e){var u=c.deletions;u===null?(c.deletions=[l],c.flags|=16):u.push(l)}}function n(c,l){if(!e)return null;for(;l!==null;)t(c,l),l=l.sibling;return null}function a(c,l){for(c=new Map;l!==null;)l.key!==null?c.set(l.key,l):c.set(l.index,l),l=l.sibling;return c}function o(c,l){return c=gt(c,l),c.index=0,c.sibling=null,c}function s(c,l,u){return c.index=u,e?(u=c.alternate,u!==null?(u=u.index,u<l?(c.flags|=2,l):u):(c.flags|=2,l)):(c.flags|=1048576,l)}function r(c){return e&&c.alternate===null&&(c.flags|=2),c}function d(c,l,u,b){return l===null||l.tag!==6?(l=bs(u,c.mode,b),l.return=c,l):(l=o(l,u),l.return=c,l)}function i(c,l,u,b){var P=u.type;return P===Ht?m(c,l,u.props.children,b,u.key):l!==null&&(l.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===at&&bi(P)===l.type)?(b=o(l,u.props),b.ref=Pn(c,l,u),b.return=c,b):(b=$a(u.type,u.key,u.props,null,c.mode,b),b.ref=Pn(c,l,u),b.return=c,b)}function p(c,l,u,b){return l===null||l.tag!==4||l.stateNode.containerInfo!==u.containerInfo||l.stateNode.implementation!==u.implementation?(l=xs(u,c.mode,b),l.return=c,l):(l=o(l,u.children||[]),l.return=c,l)}function m(c,l,u,b,P){return l===null||l.tag!==7?(l=Ot(u,c.mode,b,P),l.return=c,l):(l=o(l,u),l.return=c,l)}function f(c,l,u){if(typeof l=="string"&&l!==""||typeof l=="number")return l=bs(""+l,c.mode,u),l.return=c,l;if(typeof l=="object"&&l!==null){switch(l.$$typeof){case ba:return u=$a(l.type,l.key,l.props,null,c.mode,u),u.ref=Pn(c,null,l),u.return=c,u;case Ft:return l=xs(l,c.mode,u),l.return=c,l;case at:var b=l._init;return f(c,b(l._payload),u)}if(On(l)||kn(l))return l=Ot(l,c.mode,u,null),l.return=c,l;ja(c,l)}return null}function g(c,l,u,b){var P=l!==null?l.key:null;if(typeof u=="string"&&u!==""||typeof u=="number")return P!==null?null:d(c,l,""+u,b);if(typeof u=="object"&&u!==null){switch(u.$$typeof){case ba:return u.key===P?i(c,l,u,b):null;case Ft:return u.key===P?p(c,l,u,b):null;case at:return P=u._init,g(c,l,P(u._payload),b)}if(On(u)||kn(u))return P!==null?null:m(c,l,u,b,null);ja(c,u)}return null}function y(c,l,u,b,P){if(typeof b=="string"&&b!==""||typeof b=="number")return c=c.get(u)||null,d(l,c,""+b,P);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ba:return c=c.get(b.key===null?u:b.key)||null,i(l,c,b,P);case Ft:return c=c.get(b.key===null?u:b.key)||null,p(l,c,b,P);case at:var x=b._init;return y(c,l,u,x(b._payload),P)}if(On(b)||kn(b))return c=c.get(u)||null,m(l,c,b,P,null);ja(l,b)}return null}function k(c,l,u,b){for(var P=null,x=null,T=l,E=l=0,$=null;T!==null&&E<u.length;E++){T.index>E?($=T,T=null):$=T.sibling;var N=g(c,T,u[E],b);if(N===null){T===null&&(T=$);break}e&&T&&N.alternate===null&&t(c,T),l=s(N,l,E),x===null?P=N:x.sibling=N,x=N,T=$}if(E===u.length)return n(c,T),B&&Tt(c,E),P;if(T===null){for(;E<u.length;E++)T=f(c,u[E],b),T!==null&&(l=s(T,l,E),x===null?P=T:x.sibling=T,x=T);return B&&Tt(c,E),P}for(T=a(c,T);E<u.length;E++)$=y(T,c,E,u[E],b),$!==null&&(e&&$.alternate!==null&&T.delete($.key===null?E:$.key),l=s($,l,E),x===null?P=$:x.sibling=$,x=$);return e&&T.forEach(function(et){return t(c,et)}),B&&Tt(c,E),P}function w(c,l,u,b){var P=kn(u);if(typeof P!="function")throw Error(v(150));if(u=P.call(u),u==null)throw Error(v(151));for(var x=P=null,T=l,E=l=0,$=null,N=u.next();T!==null&&!N.done;E++,N=u.next()){T.index>E?($=T,T=null):$=T.sibling;var et=g(c,T,N.value,b);if(et===null){T===null&&(T=$);break}e&&T&&et.alternate===null&&t(c,T),l=s(et,l,E),x===null?P=et:x.sibling=et,x=et,T=$}if(N.done)return n(c,T),B&&Tt(c,E),P;if(T===null){for(;!N.done;E++,N=u.next())N=f(c,N.value,b),N!==null&&(l=s(N,l,E),x===null?P=N:x.sibling=N,x=N);return B&&Tt(c,E),P}for(T=a(c,T);!N.done;E++,N=u.next())N=y(T,c,E,N.value,b),N!==null&&(e&&N.alternate!==null&&T.delete(N.key===null?E:N.key),l=s(N,l,E),x===null?P=N:x.sibling=N,x=N);return e&&T.forEach(function(op){return t(c,op)}),B&&Tt(c,E),P}function R(c,l,u,b){if(typeof u=="object"&&u!==null&&u.type===Ht&&u.key===null&&(u=u.props.children),typeof u=="object"&&u!==null){switch(u.$$typeof){case ba:e:{for(var P=u.key,x=l;x!==null;){if(x.key===P){if(P=u.type,P===Ht){if(x.tag===7){n(c,x.sibling),l=o(x,u.props.children),l.return=c,c=l;break e}}else if(x.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===at&&bi(P)===x.type){n(c,x.sibling),l=o(x,u.props),l.ref=Pn(c,x,u),l.return=c,c=l;break e}n(c,x);break}else t(c,x);x=x.sibling}u.type===Ht?(l=Ot(u.props.children,c.mode,b,u.key),l.return=c,c=l):(b=$a(u.type,u.key,u.props,null,c.mode,b),b.ref=Pn(c,l,u),b.return=c,c=b)}return r(c);case Ft:e:{for(x=u.key;l!==null;){if(l.key===x)if(l.tag===4&&l.stateNode.containerInfo===u.containerInfo&&l.stateNode.implementation===u.implementation){n(c,l.sibling),l=o(l,u.children||[]),l.return=c,c=l;break e}else{n(c,l);break}else t(c,l);l=l.sibling}l=xs(u,c.mode,b),l.return=c,c=l}return r(c);case at:return x=u._init,R(c,l,x(u._payload),b)}if(On(u))return k(c,l,u,b);if(kn(u))return w(c,l,u,b);ja(c,u)}return typeof u=="string"&&u!==""||typeof u=="number"?(u=""+u,l!==null&&l.tag===6?(n(c,l.sibling),l=o(l,u),l.return=c,c=l):(n(c,l),l=bs(u,c.mode,b),l.return=c,c=l),r(c)):n(c,l)}return R}var ln=Ul(!0),Vl=Ul(!1),io=xt(null),lo=null,Jt=null,Mr=null;function Ir(){Mr=Jt=lo=null}function jr(e){var t=io.current;L(io),e._currentValue=t}function Js(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function an(e,t){lo=e,Mr=Jt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(ce=!0),e.firstContext=null)}function Pe(e){var t=e._currentValue;if(Mr!==e)if(e={context:e,memoizedValue:t,next:null},Jt===null){if(lo===null)throw Error(v(308));Jt=e,lo.dependencies={lanes:0,firstContext:e}}else Jt=Jt.next=e;return t}var Ct=null;function Ar(e){Ct===null?Ct=[e]:Ct.push(e)}function Gl(e,t,n,a){var o=t.interleaved;return o===null?(n.next=n,Ar(t)):(n.next=o.next,o.next=n),t.interleaved=n,Je(e,a)}function Je(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var ot=!1;function _r(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ql(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function $e(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ht(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(O&2)!==0){var o=a.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),a.pending=t,Je(e,n)}return o=a.interleaved,o===null?(t.next=t,Ar(a)):(t.next=o.next,o.next=t),a.interleaved=t,Je(e,n)}function Fa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,kr(e,n)}}function xi(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var o=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?o=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?o=s=t:s=s.next=t}else o=s=t;n={baseState:a.baseState,firstBaseUpdate:o,lastBaseUpdate:s,shared:a.shared,effects:a.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function co(e,t,n,a){var o=e.updateQueue;ot=!1;var s=o.firstBaseUpdate,r=o.lastBaseUpdate,d=o.shared.pending;if(d!==null){o.shared.pending=null;var i=d,p=i.next;i.next=null,r===null?s=p:r.next=p,r=i;var m=e.alternate;m!==null&&(m=m.updateQueue,d=m.lastBaseUpdate,d!==r&&(d===null?m.firstBaseUpdate=p:d.next=p,m.lastBaseUpdate=i))}if(s!==null){var f=o.baseState;r=0,m=p=i=null,d=s;do{var g=d.lane,y=d.eventTime;if((a&g)===g){m!==null&&(m=m.next={eventTime:y,lane:0,tag:d.tag,payload:d.payload,callback:d.callback,next:null});e:{var k=e,w=d;switch(g=t,y=n,w.tag){case 1:if(k=w.payload,typeof k=="function"){f=k.call(y,f,g);break e}f=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=w.payload,g=typeof k=="function"?k.call(y,f,g):k,g==null)break e;f=F({},f,g);break e;case 2:ot=!0}}d.callback!==null&&d.lane!==0&&(e.flags|=64,g=o.effects,g===null?o.effects=[d]:g.push(d))}else y={eventTime:y,lane:g,tag:d.tag,payload:d.payload,callback:d.callback,next:null},m===null?(p=m=y,i=f):m=m.next=y,r|=g;if(d=d.next,d===null){if(d=o.shared.pending,d===null)break;g=d,d=g.next,g.next=null,o.lastBaseUpdate=g,o.shared.pending=null}}while(!0);if(m===null&&(i=f),o.baseState=i,o.firstBaseUpdate=p,o.lastBaseUpdate=m,t=o.shared.interleaved,t!==null){o=t;do r|=o.lane,o=o.next;while(o!==t)}else s===null&&(o.shared.lanes=0);jt|=r,e.lanes=r,e.memoizedState=f}}function ki(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var a=e[t],o=a.callback;if(o!==null){if(a.callback=null,a=n,typeof o!="function")throw Error(v(191,o));o.call(a)}}}var ia={},De=xt(ia),Zn=xt(ia),ea=xt(ia);function Wt(e){if(e===ia)throw Error(v(174));return e}function Lr(e,t){switch(A(ea,t),A(Zn,e),A(De,ia),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Os(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Os(t,e)}L(De),A(De,t)}function cn(){L(De),L(Zn),L(ea)}function $l(e){Wt(ea.current);var t=Wt(De.current),n=Os(t,e.type);t!==n&&(A(Zn,e),A(De,n))}function Br(e){Zn.current===e&&(L(De),L(Zn))}var z=xt(0);function po(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var hs=[];function zr(){for(var e=0;e<hs.length;e++)hs[e]._workInProgressVersionPrimary=null;hs.length=0}var Ha=Xe.ReactCurrentDispatcher,ms=Xe.ReactCurrentBatchConfig,It=0,D=null,G=null,K=null,uo=!1,Bn=!1,ta=0,Ju=0;function te(){throw Error(v(321))}function Dr(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!je(e[n],t[n]))return!1;return!0}function Fr(e,t,n,a,o,s){if(It=s,D=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ha.current=e===null||e.memoizedState===null?eh:th,e=n(a,o),Bn){s=0;do{if(Bn=!1,ta=0,25<=s)throw Error(v(301));s+=1,K=G=null,t.updateQueue=null,Ha.current=nh,e=n(a,o)}while(Bn)}if(Ha.current=ho,t=G!==null&&G.next!==null,It=0,K=G=D=null,uo=!1,t)throw Error(v(300));return e}function Hr(){var e=ta!==0;return ta=0,e}function Le(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return K===null?D.memoizedState=K=e:K=K.next=e,K}function Ee(){if(G===null){var e=D.alternate;e=e!==null?e.memoizedState:null}else e=G.next;var t=K===null?D.memoizedState:K.next;if(t!==null)K=t,G=e;else{if(e===null)throw Error(v(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},K===null?D.memoizedState=K=e:K=K.next=e}return K}function na(e,t){return typeof t=="function"?t(e):t}function fs(e){var t=Ee(),n=t.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=e;var a=G,o=a.baseQueue,s=n.pending;if(s!==null){if(o!==null){var r=o.next;o.next=s.next,s.next=r}a.baseQueue=o=s,n.pending=null}if(o!==null){s=o.next,a=a.baseState;var d=r=null,i=null,p=s;do{var m=p.lane;if((It&m)===m)i!==null&&(i=i.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),a=p.hasEagerState?p.eagerState:e(a,p.action);else{var f={lane:m,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};i===null?(d=i=f,r=a):i=i.next=f,D.lanes|=m,jt|=m}p=p.next}while(p!==null&&p!==s);i===null?r=a:i.next=d,je(a,t.memoizedState)||(ce=!0),t.memoizedState=a,t.baseState=r,t.baseQueue=i,n.lastRenderedState=a}if(e=n.interleaved,e!==null){o=e;do s=o.lane,D.lanes|=s,jt|=s,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function gs(e){var t=Ee(),n=t.queue;if(n===null)throw Error(v(311));n.lastRenderedReducer=e;var a=n.dispatch,o=n.pending,s=t.memoizedState;if(o!==null){n.pending=null;var r=o=o.next;do s=e(s,r.action),r=r.next;while(r!==o);je(s,t.memoizedState)||(ce=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,a]}function Kl(){}function Yl(e,t){var n=D,a=Ee(),o=t(),s=!je(a.memoizedState,o);if(s&&(a.memoizedState=o,ce=!0),a=a.queue,Ur(Xl.bind(null,n,a,e),[e]),a.getSnapshot!==t||s||K!==null&&K.memoizedState.tag&1){if(n.flags|=2048,aa(9,Ql.bind(null,n,a,o,t),void 0,null),Y===null)throw Error(v(349));(It&30)!==0||Jl(n,t,o)}return o}function Jl(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=D.updateQueue,t===null?(t={lastEffect:null,stores:null},D.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ql(e,t,n,a){t.value=n,t.getSnapshot=a,Zl(t)&&ec(e)}function Xl(e,t,n){return n(function(){Zl(t)&&ec(e)})}function Zl(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!je(e,n)}catch{return!0}}function ec(e){var t=Je(e,1);t!==null&&Ie(t,e,1,-1)}function wi(e){var t=Le();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:na,lastRenderedState:e},t.queue=e,e=e.dispatch=Zu.bind(null,D,e),[t.memoizedState,e]}function aa(e,t,n,a){return e={tag:e,create:t,destroy:n,deps:a,next:null},t=D.updateQueue,t===null?(t={lastEffect:null,stores:null},D.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e)),e}function tc(){return Ee().memoizedState}function Ua(e,t,n,a){var o=Le();D.flags|=e,o.memoizedState=aa(1|t,n,void 0,a===void 0?null:a)}function Po(e,t,n,a){var o=Ee();a=a===void 0?null:a;var s=void 0;if(G!==null){var r=G.memoizedState;if(s=r.destroy,a!==null&&Dr(a,r.deps)){o.memoizedState=aa(t,n,s,a);return}}D.flags|=e,o.memoizedState=aa(1|t,n,s,a)}function Si(e,t){return Ua(8390656,8,e,t)}function Ur(e,t){return Po(2048,8,e,t)}function nc(e,t){return Po(4,2,e,t)}function ac(e,t){return Po(4,4,e,t)}function oc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function sc(e,t,n){return n=n!=null?n.concat([e]):null,Po(4,4,oc.bind(null,t,e),n)}function Vr(){}function rc(e,t){var n=Ee();t=t===void 0?null:t;var a=n.memoizedState;return a!==null&&t!==null&&Dr(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function dc(e,t){var n=Ee();t=t===void 0?null:t;var a=n.memoizedState;return a!==null&&t!==null&&Dr(t,a[1])?a[0]:(e=e(),n.memoizedState=[e,t],e)}function ic(e,t,n){return(It&21)===0?(e.baseState&&(e.baseState=!1,ce=!0),e.memoizedState=n):(je(n,t)||(n=hl(),D.lanes|=n,jt|=n,e.baseState=!0),t)}function Qu(e,t){var n=M;M=n!==0&&4>n?n:4,e(!0);var a=ms.transition;ms.transition={};try{e(!1),t()}finally{M=n,ms.transition=a}}function lc(){return Ee().memoizedState}function Xu(e,t,n){var a=ft(e);if(n={lane:a,action:n,hasEagerState:!1,eagerState:null,next:null},cc(e))pc(t,n);else if(n=Gl(e,t,n,a),n!==null){var o=de();Ie(n,e,a,o),uc(n,t,a)}}function Zu(e,t,n){var a=ft(e),o={lane:a,action:n,hasEagerState:!1,eagerState:null,next:null};if(cc(e))pc(t,o);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var r=t.lastRenderedState,d=s(r,n);if(o.hasEagerState=!0,o.eagerState=d,je(d,r)){var i=t.interleaved;i===null?(o.next=o,Ar(t)):(o.next=i.next,i.next=o),t.interleaved=o;return}}catch{}n=Gl(e,t,o,a),n!==null&&(o=de(),Ie(n,e,a,o),uc(n,t,a))}}function cc(e){var t=e.alternate;return e===D||t!==null&&t===D}function pc(e,t){Bn=uo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function uc(e,t,n){if((n&4194240)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,kr(e,n)}}var ho={readContext:Pe,useCallback:te,useContext:te,useEffect:te,useImperativeHandle:te,useInsertionEffect:te,useLayoutEffect:te,useMemo:te,useReducer:te,useRef:te,useState:te,useDebugValue:te,useDeferredValue:te,useTransition:te,useMutableSource:te,useSyncExternalStore:te,useId:te,unstable_isNewReconciler:!1},eh={readContext:Pe,useCallback:function(e,t){return Le().memoizedState=[e,t===void 0?null:t],e},useContext:Pe,useEffect:Si,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Ua(4194308,4,oc.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ua(4194308,4,e,t)},useInsertionEffect:function(e,t){return Ua(4,2,e,t)},useMemo:function(e,t){var n=Le();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var a=Le();return t=n!==void 0?n(t):t,a.memoizedState=a.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},a.queue=e,e=e.dispatch=Xu.bind(null,D,e),[a.memoizedState,e]},useRef:function(e){var t=Le();return e={current:e},t.memoizedState=e},useState:wi,useDebugValue:Vr,useDeferredValue:function(e){return Le().memoizedState=e},useTransition:function(){var e=wi(!1),t=e[0];return e=Qu.bind(null,e[1]),Le().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var a=D,o=Le();if(B){if(n===void 0)throw Error(v(407));n=n()}else{if(n=t(),Y===null)throw Error(v(349));(It&30)!==0||Jl(a,t,n)}o.memoizedState=n;var s={value:n,getSnapshot:t};return o.queue=s,Si(Xl.bind(null,a,s,e),[e]),a.flags|=2048,aa(9,Ql.bind(null,a,s,n,t),void 0,null),n},useId:function(){var e=Le(),t=Y.identifierPrefix;if(B){var n=qe,a=Ge;n=(a&~(1<<32-Me(a)-1)).toString(32)+n,t=":"+t+"R"+n,n=ta++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Ju++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},th={readContext:Pe,useCallback:rc,useContext:Pe,useEffect:Ur,useImperativeHandle:sc,useInsertionEffect:nc,useLayoutEffect:ac,useMemo:dc,useReducer:fs,useRef:tc,useState:function(){return fs(na)},useDebugValue:Vr,useDeferredValue:function(e){var t=Ee();return ic(t,G.memoizedState,e)},useTransition:function(){var e=fs(na)[0],t=Ee().memoizedState;return[e,t]},useMutableSource:Kl,useSyncExternalStore:Yl,useId:lc,unstable_isNewReconciler:!1},nh={readContext:Pe,useCallback:rc,useContext:Pe,useEffect:Ur,useImperativeHandle:sc,useInsertionEffect:nc,useLayoutEffect:ac,useMemo:dc,useReducer:gs,useRef:tc,useState:function(){return gs(na)},useDebugValue:Vr,useDeferredValue:function(e){var t=Ee();return G===null?t.memoizedState=e:ic(t,G.memoizedState,e)},useTransition:function(){var e=gs(na)[0],t=Ee().memoizedState;return[e,t]},useMutableSource:Kl,useSyncExternalStore:Yl,useId:lc,unstable_isNewReconciler:!1};function Re(e,t){if(e&&e.defaultProps){t=F({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Qs(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:F({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Eo={isMounted:function(e){return(e=e._reactInternals)?Lt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var a=de(),o=ft(e),s=$e(a,o);s.payload=t,n!=null&&(s.callback=n),t=ht(e,s,o),t!==null&&(Ie(t,e,o,a),Fa(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=de(),o=ft(e),s=$e(a,o);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=ht(e,s,o),t!==null&&(Ie(t,e,o,a),Fa(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=de(),a=ft(e),o=$e(n,a);o.tag=2,t!=null&&(o.callback=t),t=ht(e,o,a),t!==null&&(Ie(t,e,a,n),Fa(t,e,a))}};function Ti(e,t,n,a,o,s,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,s,r):t.prototype&&t.prototype.isPureReactComponent?!Yn(n,a)||!Yn(o,s):!0}function hc(e,t,n){var a=!1,o=vt,s=t.contextType;return typeof s=="object"&&s!==null?s=Pe(s):(o=ue(t)?Nt:oe.current,a=t.contextTypes,s=(a=a!=null)?rn(e,o):vt),t=new t(n,s),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Eo,e.stateNode=t,t._reactInternals=e,a&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=s),t}function Pi(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Eo.enqueueReplaceState(t,t.state,null)}function Xs(e,t,n,a){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},_r(e);var s=t.contextType;typeof s=="object"&&s!==null?o.context=Pe(s):(s=ue(t)?Nt:oe.current,o.context=rn(e,s)),o.state=e.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(Qs(e,t,s,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Eo.enqueueReplaceState(o,o.state,null),co(e,n,o,a),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function pn(e,t){try{var n="",a=t;do n+=Mp(a),a=a.return;while(a);var o=n}catch(s){o=`
Error generating stack: `+s.message+`
`+s.stack}return{value:e,source:t,stack:o,digest:null}}function ys(e,t,n){return{value:e,source:null,stack:n!=null?n:null,digest:t!=null?t:null}}function Zs(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var ah=typeof WeakMap=="function"?WeakMap:Map;function mc(e,t,n){n=$e(-1,n),n.tag=3,n.payload={element:null};var a=t.value;return n.callback=function(){fo||(fo=!0,lr=a),Zs(e,t)},n}function fc(e,t,n){n=$e(-1,n),n.tag=3;var a=e.type.getDerivedStateFromError;if(typeof a=="function"){var o=t.value;n.payload=function(){return a(o)},n.callback=function(){Zs(e,t)}}var s=e.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Zs(e,t),typeof a!="function"&&(mt===null?mt=new Set([this]):mt.add(this));var r=t.stack;this.componentDidCatch(t.value,{componentStack:r!==null?r:""})}),n}function Ei(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new ah;var o=new Set;a.set(t,o)}else o=a.get(t),o===void 0&&(o=new Set,a.set(t,o));o.has(n)||(o.add(n),e=yh.bind(null,e,t,n),t.then(e,e))}function Ci(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Wi(e,t,n,a,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=$e(-1,1),t.tag=2,ht(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var oh=Xe.ReactCurrentOwner,ce=!1;function re(e,t,n,a){t.child=e===null?Vl(t,null,n,a):ln(t,e.child,n,a)}function Ri(e,t,n,a,o){n=n.render;var s=t.ref;return an(t,o),a=Fr(e,t,n,a,s,o),n=Hr(),e!==null&&!ce?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Qe(e,t,o)):(B&&n&&Rr(t),t.flags|=1,re(e,t,a,o),t.child)}function Oi(e,t,n,a,o){if(e===null){var s=n.type;return typeof s=="function"&&!Xr(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=s,gc(e,t,s,a,o)):(e=$a(n.type,null,a,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,(e.lanes&o)===0){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:Yn,n(r,a)&&e.ref===t.ref)return Qe(e,t,o)}return t.flags|=1,e=gt(s,a),e.ref=t.ref,e.return=t,t.child=e}function gc(e,t,n,a,o){if(e!==null){var s=e.memoizedProps;if(Yn(s,a)&&e.ref===t.ref)if(ce=!1,t.pendingProps=a=s,(e.lanes&o)!==0)(e.flags&131072)!==0&&(ce=!0);else return t.lanes=e.lanes,Qe(e,t,o)}return er(e,t,n,a,o)}function yc(e,t,n){var a=t.pendingProps,o=a.children,s=e!==null?e.memoizedState:null;if(a.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},A(Xt,me),me|=n;else{if((n&1073741824)===0)return e=s!==null?s.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,A(Xt,me),me|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=s!==null?s.baseLanes:n,A(Xt,me),me|=a}else s!==null?(a=s.baseLanes|n,t.memoizedState=null):a=n,A(Xt,me),me|=a;return re(e,t,o,n),t.child}function vc(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function er(e,t,n,a,o){var s=ue(n)?Nt:oe.current;return s=rn(t,s),an(t,o),n=Fr(e,t,n,a,s,o),a=Hr(),e!==null&&!ce?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Qe(e,t,o)):(B&&a&&Rr(t),t.flags|=1,re(e,t,n,o),t.child)}function Ni(e,t,n,a,o){if(ue(n)){var s=!0;oo(t)}else s=!1;if(an(t,o),t.stateNode===null)Va(e,t),hc(t,n,a),Xs(t,n,a,o),a=!0;else if(e===null){var r=t.stateNode,d=t.memoizedProps;r.props=d;var i=r.context,p=n.contextType;typeof p=="object"&&p!==null?p=Pe(p):(p=ue(n)?Nt:oe.current,p=rn(t,p));var m=n.getDerivedStateFromProps,f=typeof m=="function"||typeof r.getSnapshotBeforeUpdate=="function";f||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(d!==a||i!==p)&&Pi(t,r,a,p),ot=!1;var g=t.memoizedState;r.state=g,co(t,a,r,o),i=t.memoizedState,d!==a||g!==i||pe.current||ot?(typeof m=="function"&&(Qs(t,n,m,a),i=t.memoizedState),(d=ot||Ti(t,n,d,a,g,i,p))?(f||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=i),r.props=a,r.state=i,r.context=p,a=d):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,ql(e,t),d=t.memoizedProps,p=t.type===t.elementType?d:Re(t.type,d),r.props=p,f=t.pendingProps,g=r.context,i=n.contextType,typeof i=="object"&&i!==null?i=Pe(i):(i=ue(n)?Nt:oe.current,i=rn(t,i));var y=n.getDerivedStateFromProps;(m=typeof y=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(d!==f||g!==i)&&Pi(t,r,a,i),ot=!1,g=t.memoizedState,r.state=g,co(t,a,r,o);var k=t.memoizedState;d!==f||g!==k||pe.current||ot?(typeof y=="function"&&(Qs(t,n,y,a),k=t.memoizedState),(p=ot||Ti(t,n,p,a,g,k,i)||!1)?(m||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,k,i),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,k,i)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||d===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=k),r.props=a,r.state=k,r.context=i,a=p):(typeof r.componentDidUpdate!="function"||d===e.memoizedProps&&g===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||d===e.memoizedProps&&g===e.memoizedState||(t.flags|=1024),a=!1)}return tr(e,t,n,a,s,o)}function tr(e,t,n,a,o,s){vc(e,t);var r=(t.flags&128)!==0;if(!a&&!r)return o&&gi(t,n,!1),Qe(e,t,s);a=t.stateNode,oh.current=t;var d=r&&typeof n.getDerivedStateFromError!="function"?null:a.render();return t.flags|=1,e!==null&&r?(t.child=ln(t,e.child,null,s),t.child=ln(t,null,d,s)):re(e,t,d,s),t.memoizedState=a.state,o&&gi(t,n,!0),t.child}function bc(e){var t=e.stateNode;t.pendingContext?fi(e,t.pendingContext,t.pendingContext!==t.context):t.context&&fi(e,t.context,!1),Lr(e,t.containerInfo)}function Mi(e,t,n,a,o){return dn(),Nr(o),t.flags|=256,re(e,t,n,a),t.child}var nr={dehydrated:null,treeContext:null,retryLane:0};function ar(e){return{baseLanes:e,cachePool:null,transitions:null}}function xc(e,t,n){var a=t.pendingProps,o=z.current,s=!1,r=(t.flags&128)!==0,d;if((d=r)||(d=e!==null&&e.memoizedState===null?!1:(o&2)!==0),d?(s=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),A(z,o&1),e===null)return Ys(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(r=a.children,e=a.fallback,s?(a=t.mode,s=t.child,r={mode:"hidden",children:r},(a&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=r):s=Ro(r,a,0,null),e=Ot(e,a,n,null),s.return=t,e.return=t,s.sibling=e,t.child=s,t.child.memoizedState=ar(n),t.memoizedState=nr,e):Gr(t,r));if(o=e.memoizedState,o!==null&&(d=o.dehydrated,d!==null))return sh(e,t,r,a,d,o,n);if(s){s=a.fallback,r=t.mode,o=e.child,d=o.sibling;var i={mode:"hidden",children:a.children};return(r&1)===0&&t.child!==o?(a=t.child,a.childLanes=0,a.pendingProps=i,t.deletions=null):(a=gt(o,i),a.subtreeFlags=o.subtreeFlags&14680064),d!==null?s=gt(d,s):(s=Ot(s,r,n,null),s.flags|=2),s.return=t,a.return=t,a.sibling=s,t.child=a,a=s,s=t.child,r=e.child.memoizedState,r=r===null?ar(n):{baseLanes:r.baseLanes|n,cachePool:null,transitions:r.transitions},s.memoizedState=r,s.childLanes=e.childLanes&~n,t.memoizedState=nr,a}return s=e.child,e=s.sibling,a=gt(s,{mode:"visible",children:a.children}),(t.mode&1)===0&&(a.lanes=n),a.return=t,a.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=a,t.memoizedState=null,a}function Gr(e,t){return t=Ro({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Aa(e,t,n,a){return a!==null&&Nr(a),ln(t,e.child,null,n),e=Gr(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function sh(e,t,n,a,o,s,r){if(n)return t.flags&256?(t.flags&=-257,a=ys(Error(v(422))),Aa(e,t,r,a)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(s=a.fallback,o=t.mode,a=Ro({mode:"visible",children:a.children},o,0,null),s=Ot(s,o,r,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,(t.mode&1)!==0&&ln(t,e.child,null,r),t.child.memoizedState=ar(r),t.memoizedState=nr,s);if((t.mode&1)===0)return Aa(e,t,r,null);if(o.data==="$!"){if(a=o.nextSibling&&o.nextSibling.dataset,a)var d=a.dgst;return a=d,s=Error(v(419)),a=ys(s,a,void 0),Aa(e,t,r,a)}if(d=(r&e.childLanes)!==0,ce||d){if(a=Y,a!==null){switch(r&-r){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(a.suspendedLanes|r))!==0?0:o,o!==0&&o!==s.retryLane&&(s.retryLane=o,Je(e,o),Ie(a,e,o,-1))}return Qr(),a=ys(Error(v(421))),Aa(e,t,r,a)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=vh.bind(null,e),o._reactRetry=t,null):(e=s.treeContext,fe=ut(o.nextSibling),ge=t,B=!0,Ne=null,e!==null&&(ke[we++]=Ge,ke[we++]=qe,ke[we++]=Mt,Ge=e.id,qe=e.overflow,Mt=t),t=Gr(t,a.children),t.flags|=4096,t)}function Ii(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Js(e.return,t,n)}function vs(e,t,n,a,o){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:o}:(s.isBackwards=t,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=n,s.tailMode=o)}function kc(e,t,n){var a=t.pendingProps,o=a.revealOrder,s=a.tail;if(re(e,t,a.children,n),a=z.current,(a&2)!==0)a=a&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ii(e,n,t);else if(e.tag===19)Ii(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}if(A(z,a),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&po(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),vs(t,!1,o,n,s);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&po(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}vs(t,!0,n,null,s);break;case"together":vs(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Va(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Qe(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),jt|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(v(153));if(t.child!==null){for(e=t.child,n=gt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=gt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function rh(e,t,n){switch(t.tag){case 3:bc(t),dn();break;case 5:$l(t);break;case 1:ue(t.type)&&oo(t);break;case 4:Lr(t,t.stateNode.containerInfo);break;case 10:var a=t.type._context,o=t.memoizedProps.value;A(io,a._currentValue),a._currentValue=o;break;case 13:if(a=t.memoizedState,a!==null)return a.dehydrated!==null?(A(z,z.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?xc(e,t,n):(A(z,z.current&1),e=Qe(e,t,n),e!==null?e.sibling:null);A(z,z.current&1);break;case 19:if(a=(n&t.childLanes)!==0,(e.flags&128)!==0){if(a)return kc(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),A(z,z.current),a)break;return null;case 22:case 23:return t.lanes=0,yc(e,t,n)}return Qe(e,t,n)}var wc,or,Sc,Tc;wc=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};or=function(){};Sc=function(e,t,n,a){var o=e.memoizedProps;if(o!==a){e=t.stateNode,Wt(De.current);var s=null;switch(n){case"input":o=Es(e,o),a=Es(e,a),s=[];break;case"select":o=F({},o,{value:void 0}),a=F({},a,{value:void 0}),s=[];break;case"textarea":o=Rs(e,o),a=Rs(e,a),s=[];break;default:typeof o.onClick!="function"&&typeof a.onClick=="function"&&(e.onclick=no)}Ns(n,a);var r;n=null;for(p in o)if(!a.hasOwnProperty(p)&&o.hasOwnProperty(p)&&o[p]!=null)if(p==="style"){var d=o[p];for(r in d)d.hasOwnProperty(r)&&(n||(n={}),n[r]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(Hn.hasOwnProperty(p)?s||(s=[]):(s=s||[]).push(p,null));for(p in a){var i=a[p];if(d=o!=null?o[p]:void 0,a.hasOwnProperty(p)&&i!==d&&(i!=null||d!=null))if(p==="style")if(d){for(r in d)!d.hasOwnProperty(r)||i&&i.hasOwnProperty(r)||(n||(n={}),n[r]="");for(r in i)i.hasOwnProperty(r)&&d[r]!==i[r]&&(n||(n={}),n[r]=i[r])}else n||(s||(s=[]),s.push(p,n)),n=i;else p==="dangerouslySetInnerHTML"?(i=i?i.__html:void 0,d=d?d.__html:void 0,i!=null&&d!==i&&(s=s||[]).push(p,i)):p==="children"?typeof i!="string"&&typeof i!="number"||(s=s||[]).push(p,""+i):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(Hn.hasOwnProperty(p)?(i!=null&&p==="onScroll"&&_("scroll",e),s||d===i||(s=[])):(s=s||[]).push(p,i))}n&&(s=s||[]).push("style",n);var p=s;(t.updateQueue=p)&&(t.flags|=4)}};Tc=function(e,t,n,a){n!==a&&(t.flags|=4)};function En(e,t){if(!B)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,a|=o.subtreeFlags&14680064,a|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,a|=o.subtreeFlags,a|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function dh(e,t,n){var a=t.pendingProps;switch(Or(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ne(t),null;case 1:return ue(t.type)&&ao(),ne(t),null;case 3:return a=t.stateNode,cn(),L(pe),L(oe),zr(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Ia(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ne!==null&&(ur(Ne),Ne=null))),or(e,t),ne(t),null;case 5:Br(t);var o=Wt(ea.current);if(n=t.type,e!==null&&t.stateNode!=null)Sc(e,t,n,a,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!a){if(t.stateNode===null)throw Error(v(166));return ne(t),null}if(e=Wt(De.current),Ia(t)){a=t.stateNode,n=t.type;var s=t.memoizedProps;switch(a[Be]=t,a[Xn]=s,e=(t.mode&1)!==0,n){case"dialog":_("cancel",a),_("close",a);break;case"iframe":case"object":case"embed":_("load",a);break;case"video":case"audio":for(o=0;o<Mn.length;o++)_(Mn[o],a);break;case"source":_("error",a);break;case"img":case"image":case"link":_("error",a),_("load",a);break;case"details":_("toggle",a);break;case"input":Fd(a,s),_("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!s.multiple},_("invalid",a);break;case"textarea":Ud(a,s),_("invalid",a)}Ns(n,s),o=null;for(var r in s)if(s.hasOwnProperty(r)){var d=s[r];r==="children"?typeof d=="string"?a.textContent!==d&&(s.suppressHydrationWarning!==!0&&Ma(a.textContent,d,e),o=["children",d]):typeof d=="number"&&a.textContent!==""+d&&(s.suppressHydrationWarning!==!0&&Ma(a.textContent,d,e),o=["children",""+d]):Hn.hasOwnProperty(r)&&d!=null&&r==="onScroll"&&_("scroll",a)}switch(n){case"input":xa(a),Hd(a,s,!0);break;case"textarea":xa(a),Vd(a);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(a.onclick=no)}a=o,t.updateQueue=a,a!==null&&(t.flags|=4)}else{r=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Xi(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=r.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof a.is=="string"?e=r.createElement(n,{is:a.is}):(e=r.createElement(n),n==="select"&&(r=e,a.multiple?r.multiple=!0:a.size&&(r.size=a.size))):e=r.createElementNS(e,n),e[Be]=t,e[Xn]=a,wc(e,t,!1,!1),t.stateNode=e;e:{switch(r=Ms(n,a),n){case"dialog":_("cancel",e),_("close",e),o=a;break;case"iframe":case"object":case"embed":_("load",e),o=a;break;case"video":case"audio":for(o=0;o<Mn.length;o++)_(Mn[o],e);o=a;break;case"source":_("error",e),o=a;break;case"img":case"image":case"link":_("error",e),_("load",e),o=a;break;case"details":_("toggle",e),o=a;break;case"input":Fd(e,a),o=Es(e,a),_("invalid",e);break;case"option":o=a;break;case"select":e._wrapperState={wasMultiple:!!a.multiple},o=F({},a,{value:void 0}),_("invalid",e);break;case"textarea":Ud(e,a),o=Rs(e,a),_("invalid",e);break;default:o=a}Ns(n,o),d=o;for(s in d)if(d.hasOwnProperty(s)){var i=d[s];s==="style"?tl(e,i):s==="dangerouslySetInnerHTML"?(i=i?i.__html:void 0,i!=null&&Zi(e,i)):s==="children"?typeof i=="string"?(n!=="textarea"||i!=="")&&Un(e,i):typeof i=="number"&&Un(e,""+i):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Hn.hasOwnProperty(s)?i!=null&&s==="onScroll"&&_("scroll",e):i!=null&&fr(e,s,i,r))}switch(n){case"input":xa(e),Hd(e,a,!1);break;case"textarea":xa(e),Vd(e);break;case"option":a.value!=null&&e.setAttribute("value",""+yt(a.value));break;case"select":e.multiple=!!a.multiple,s=a.value,s!=null?Zt(e,!!a.multiple,s,!1):a.defaultValue!=null&&Zt(e,!!a.multiple,a.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=no)}switch(n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ne(t),null;case 6:if(e&&t.stateNode!=null)Tc(e,t,e.memoizedProps,a);else{if(typeof a!="string"&&t.stateNode===null)throw Error(v(166));if(n=Wt(ea.current),Wt(De.current),Ia(t)){if(a=t.stateNode,n=t.memoizedProps,a[Be]=t,(s=a.nodeValue!==n)&&(e=ge,e!==null))switch(e.tag){case 3:Ma(a.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ma(a.nodeValue,n,(e.mode&1)!==0)}s&&(t.flags|=4)}else a=(n.nodeType===9?n:n.ownerDocument).createTextNode(a),a[Be]=t,t.stateNode=a}return ne(t),null;case 13:if(L(z),a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(B&&fe!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Hl(),dn(),t.flags|=98560,s=!1;else if(s=Ia(t),a!==null&&a.dehydrated!==null){if(e===null){if(!s)throw Error(v(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(v(317));s[Be]=t}else dn(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ne(t),s=!1}else Ne!==null&&(ur(Ne),Ne=null),s=!0;if(!s)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(a=a!==null,a!==(e!==null&&e.memoizedState!==null)&&a&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(z.current&1)!==0?q===0&&(q=3):Qr())),t.updateQueue!==null&&(t.flags|=4),ne(t),null);case 4:return cn(),or(e,t),e===null&&Jn(t.stateNode.containerInfo),ne(t),null;case 10:return jr(t.type._context),ne(t),null;case 17:return ue(t.type)&&ao(),ne(t),null;case 19:if(L(z),s=t.memoizedState,s===null)return ne(t),null;if(a=(t.flags&128)!==0,r=s.rendering,r===null)if(a)En(s,!1);else{if(q!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=po(e),r!==null){for(t.flags|=128,En(s,!1),a=r.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),t.subtreeFlags=0,a=n,n=t.child;n!==null;)s=n,e=a,s.flags&=14680066,r=s.alternate,r===null?(s.childLanes=0,s.lanes=e,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=r.childLanes,s.lanes=r.lanes,s.child=r.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=r.memoizedProps,s.memoizedState=r.memoizedState,s.updateQueue=r.updateQueue,s.type=r.type,e=r.dependencies,s.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return A(z,z.current&1|2),t.child}e=e.sibling}s.tail!==null&&U()>un&&(t.flags|=128,a=!0,En(s,!1),t.lanes=4194304)}else{if(!a)if(e=po(r),e!==null){if(t.flags|=128,a=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),En(s,!0),s.tail===null&&s.tailMode==="hidden"&&!r.alternate&&!B)return ne(t),null}else 2*U()-s.renderingStartTime>un&&n!==1073741824&&(t.flags|=128,a=!0,En(s,!1),t.lanes=4194304);s.isBackwards?(r.sibling=t.child,t.child=r):(n=s.last,n!==null?n.sibling=r:t.child=r,s.last=r)}return s.tail!==null?(t=s.tail,s.rendering=t,s.tail=t.sibling,s.renderingStartTime=U(),t.sibling=null,n=z.current,A(z,a?n&1|2:n&1),t):(ne(t),null);case 22:case 23:return Jr(),a=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==a&&(t.flags|=8192),a&&(t.mode&1)!==0?(me&1073741824)!==0&&(ne(t),t.subtreeFlags&6&&(t.flags|=8192)):ne(t),null;case 24:return null;case 25:return null}throw Error(v(156,t.tag))}function ih(e,t){switch(Or(t),t.tag){case 1:return ue(t.type)&&ao(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return cn(),L(pe),L(oe),zr(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Br(t),null;case 13:if(L(z),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(v(340));dn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return L(z),null;case 4:return cn(),null;case 10:return jr(t.type._context),null;case 22:case 23:return Jr(),null;case 24:return null;default:return null}}var _a=!1,ae=!1,lh=typeof WeakSet=="function"?WeakSet:Set,S=null;function Qt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(a){H(e,t,a)}else n.current=null}function sr(e,t,n){try{n()}catch(a){H(e,t,a)}}var ji=!1;function ch(e,t){if(Hs=Za,e=Rl(),Wr(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var o=a.anchorOffset,s=a.focusNode;a=a.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var r=0,d=-1,i=-1,p=0,m=0,f=e,g=null;t:for(;;){for(var y;f!==n||o!==0&&f.nodeType!==3||(d=r+o),f!==s||a!==0&&f.nodeType!==3||(i=r+a),f.nodeType===3&&(r+=f.nodeValue.length),(y=f.firstChild)!==null;)g=f,f=y;for(;;){if(f===e)break t;if(g===n&&++p===o&&(d=r),g===s&&++m===a&&(i=r),(y=f.nextSibling)!==null)break;f=g,g=f.parentNode}f=y}n=d===-1||i===-1?null:{start:d,end:i}}else n=null}n=n||{start:0,end:0}}else n=null;for(Us={focusedElem:e,selectionRange:n},Za=!1,S=t;S!==null;)if(t=S,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,S=e;else for(;S!==null;){t=S;try{var k=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(k!==null){var w=k.memoizedProps,R=k.memoizedState,c=t.stateNode,l=c.getSnapshotBeforeUpdate(t.elementType===t.type?w:Re(t.type,w),R);c.__reactInternalSnapshotBeforeUpdate=l}break;case 3:var u=t.stateNode.containerInfo;u.nodeType===1?u.textContent="":u.nodeType===9&&u.documentElement&&u.removeChild(u.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(v(163))}}catch(b){H(t,t.return,b)}if(e=t.sibling,e!==null){e.return=t.return,S=e;break}S=t.return}return k=ji,ji=!1,k}function zn(e,t,n){var a=t.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var o=a=a.next;do{if((o.tag&e)===e){var s=o.destroy;o.destroy=void 0,s!==void 0&&sr(t,n,s)}o=o.next}while(o!==a)}}function Co(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var a=n.create;n.destroy=a()}n=n.next}while(n!==t)}}function rr(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function Pc(e){var t=e.alternate;t!==null&&(e.alternate=null,Pc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Be],delete t[Xn],delete t[qs],delete t[qu],delete t[$u])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ec(e){return e.tag===5||e.tag===3||e.tag===4}function Ai(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ec(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function dr(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=no));else if(a!==4&&(e=e.child,e!==null))for(dr(e,t,n),e=e.sibling;e!==null;)dr(e,t,n),e=e.sibling}function ir(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(e=e.child,e!==null))for(ir(e,t,n),e=e.sibling;e!==null;)ir(e,t,n),e=e.sibling}var J=null,Oe=!1;function nt(e,t,n){for(n=n.child;n!==null;)Cc(e,t,n),n=n.sibling}function Cc(e,t,n){if(ze&&typeof ze.onCommitFiberUnmount=="function")try{ze.onCommitFiberUnmount(bo,n)}catch{}switch(n.tag){case 5:ae||Qt(n,t);case 6:var a=J,o=Oe;J=null,nt(e,t,n),J=a,Oe=o,J!==null&&(Oe?(e=J,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):J.removeChild(n.stateNode));break;case 18:J!==null&&(Oe?(e=J,n=n.stateNode,e.nodeType===8?ps(e.parentNode,n):e.nodeType===1&&ps(e,n),$n(e)):ps(J,n.stateNode));break;case 4:a=J,o=Oe,J=n.stateNode.containerInfo,Oe=!0,nt(e,t,n),J=a,Oe=o;break;case 0:case 11:case 14:case 15:if(!ae&&(a=n.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){o=a=a.next;do{var s=o,r=s.destroy;s=s.tag,r!==void 0&&((s&2)!==0||(s&4)!==0)&&sr(n,t,r),o=o.next}while(o!==a)}nt(e,t,n);break;case 1:if(!ae&&(Qt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=n.memoizedProps,a.state=n.memoizedState,a.componentWillUnmount()}catch(d){H(n,t,d)}nt(e,t,n);break;case 21:nt(e,t,n);break;case 22:n.mode&1?(ae=(a=ae)||n.memoizedState!==null,nt(e,t,n),ae=a):nt(e,t,n);break;default:nt(e,t,n)}}function _i(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new lh),t.forEach(function(a){var o=bh.bind(null,e,a);n.has(a)||(n.add(a),a.then(o,o))})}}function We(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var o=n[a];try{var s=e,r=t,d=r;e:for(;d!==null;){switch(d.tag){case 5:J=d.stateNode,Oe=!1;break e;case 3:J=d.stateNode.containerInfo,Oe=!0;break e;case 4:J=d.stateNode.containerInfo,Oe=!0;break e}d=d.return}if(J===null)throw Error(v(160));Cc(s,r,o),J=null,Oe=!1;var i=o.alternate;i!==null&&(i.return=null),o.return=null}catch(p){H(o,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Wc(t,e),t=t.sibling}function Wc(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(We(t,e),_e(e),a&4){try{zn(3,e,e.return),Co(3,e)}catch(w){H(e,e.return,w)}try{zn(5,e,e.return)}catch(w){H(e,e.return,w)}}break;case 1:We(t,e),_e(e),a&512&&n!==null&&Qt(n,n.return);break;case 5:if(We(t,e),_e(e),a&512&&n!==null&&Qt(n,n.return),e.flags&32){var o=e.stateNode;try{Un(o,"")}catch(w){H(e,e.return,w)}}if(a&4&&(o=e.stateNode,o!=null)){var s=e.memoizedProps,r=n!==null?n.memoizedProps:s,d=e.type,i=e.updateQueue;if(e.updateQueue=null,i!==null)try{d==="input"&&s.type==="radio"&&s.name!=null&&Ji(o,s),Ms(d,r);var p=Ms(d,s);for(r=0;r<i.length;r+=2){var m=i[r],f=i[r+1];m==="style"?tl(o,f):m==="dangerouslySetInnerHTML"?Zi(o,f):m==="children"?Un(o,f):fr(o,m,f,p)}switch(d){case"input":Cs(o,s);break;case"textarea":Qi(o,s);break;case"select":var g=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!s.multiple;var y=s.value;y!=null?Zt(o,!!s.multiple,y,!1):g!==!!s.multiple&&(s.defaultValue!=null?Zt(o,!!s.multiple,s.defaultValue,!0):Zt(o,!!s.multiple,s.multiple?[]:"",!1))}o[Xn]=s}catch(w){H(e,e.return,w)}}break;case 6:if(We(t,e),_e(e),a&4){if(e.stateNode===null)throw Error(v(162));o=e.stateNode,s=e.memoizedProps;try{o.nodeValue=s}catch(w){H(e,e.return,w)}}break;case 3:if(We(t,e),_e(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{$n(t.containerInfo)}catch(w){H(e,e.return,w)}break;case 4:We(t,e),_e(e);break;case 13:We(t,e),_e(e),o=e.child,o.flags&8192&&(s=o.memoizedState!==null,o.stateNode.isHidden=s,!s||o.alternate!==null&&o.alternate.memoizedState!==null||(Kr=U())),a&4&&_i(e);break;case 22:if(m=n!==null&&n.memoizedState!==null,e.mode&1?(ae=(p=ae)||m,We(t,e),ae=p):We(t,e),_e(e),a&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!m&&(e.mode&1)!==0)for(S=e,m=e.child;m!==null;){for(f=S=m;S!==null;){switch(g=S,y=g.child,g.tag){case 0:case 11:case 14:case 15:zn(4,g,g.return);break;case 1:Qt(g,g.return);var k=g.stateNode;if(typeof k.componentWillUnmount=="function"){a=g,n=g.return;try{t=a,k.props=t.memoizedProps,k.state=t.memoizedState,k.componentWillUnmount()}catch(w){H(a,n,w)}}break;case 5:Qt(g,g.return);break;case 22:if(g.memoizedState!==null){Bi(f);continue}}y!==null?(y.return=g,S=y):Bi(f)}m=m.sibling}e:for(m=null,f=e;;){if(f.tag===5){if(m===null){m=f;try{o=f.stateNode,p?(s=o.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(d=f.stateNode,i=f.memoizedProps.style,r=i!=null&&i.hasOwnProperty("display")?i.display:null,d.style.display=el("display",r))}catch(w){H(e,e.return,w)}}}else if(f.tag===6){if(m===null)try{f.stateNode.nodeValue=p?"":f.memoizedProps}catch(w){H(e,e.return,w)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;m===f&&(m=null),f=f.return}m===f&&(m=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:We(t,e),_e(e),a&4&&_i(e);break;case 21:break;default:We(t,e),_e(e)}}function _e(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Ec(n)){var a=n;break e}n=n.return}throw Error(v(160))}switch(a.tag){case 5:var o=a.stateNode;a.flags&32&&(Un(o,""),a.flags&=-33);var s=Ai(e);ir(e,s,o);break;case 3:case 4:var r=a.stateNode.containerInfo,d=Ai(e);dr(e,d,r);break;default:throw Error(v(161))}}catch(i){H(e,e.return,i)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ph(e,t,n){S=e,Rc(e,t,n)}function Rc(e,t,n){for(var a=(e.mode&1)!==0;S!==null;){var o=S,s=o.child;if(o.tag===22&&a){var r=o.memoizedState!==null||_a;if(!r){var d=o.alternate,i=d!==null&&d.memoizedState!==null||ae;d=_a;var p=ae;if(_a=r,(ae=i)&&!p)for(S=o;S!==null;)r=S,i=r.child,r.tag===22&&r.memoizedState!==null?zi(o):i!==null?(i.return=r,S=i):zi(o);for(;s!==null;)S=s,Rc(s,t,n),s=s.sibling;S=o,_a=d,ae=p}Li(e,t,n)}else(o.subtreeFlags&8772)!==0&&s!==null?(s.return=o,S=s):Li(e,t,n)}}function Li(e){for(;S!==null;){var t=S;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:ae||Co(5,t);break;case 1:var a=t.stateNode;if(t.flags&4&&!ae)if(n===null)a.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Re(t.type,n.memoizedProps);a.componentDidUpdate(o,n.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var s=t.updateQueue;s!==null&&ki(t,s,a);break;case 3:var r=t.updateQueue;if(r!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}ki(t,r,n)}break;case 5:var d=t.stateNode;if(n===null&&t.flags&4){n=d;var i=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":i.autoFocus&&n.focus();break;case"img":i.src&&(n.src=i.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var m=p.memoizedState;if(m!==null){var f=m.dehydrated;f!==null&&$n(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(v(163))}ae||t.flags&512&&rr(t)}catch(g){H(t,t.return,g)}}if(t===e){S=null;break}if(n=t.sibling,n!==null){n.return=t.return,S=n;break}S=t.return}}function Bi(e){for(;S!==null;){var t=S;if(t===e){S=null;break}var n=t.sibling;if(n!==null){n.return=t.return,S=n;break}S=t.return}}function zi(e){for(;S!==null;){var t=S;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Co(4,t)}catch(i){H(t,n,i)}break;case 1:var a=t.stateNode;if(typeof a.componentDidMount=="function"){var o=t.return;try{a.componentDidMount()}catch(i){H(t,o,i)}}var s=t.return;try{rr(t)}catch(i){H(t,s,i)}break;case 5:var r=t.return;try{rr(t)}catch(i){H(t,r,i)}}}catch(i){H(t,t.return,i)}if(t===e){S=null;break}var d=t.sibling;if(d!==null){d.return=t.return,S=d;break}S=t.return}}var uh=Math.ceil,mo=Xe.ReactCurrentDispatcher,qr=Xe.ReactCurrentOwner,Te=Xe.ReactCurrentBatchConfig,O=0,Y=null,V=null,Q=0,me=0,Xt=xt(0),q=0,oa=null,jt=0,Wo=0,$r=0,Dn=null,le=null,Kr=0,un=1/0,Ue=null,fo=!1,lr=null,mt=null,La=!1,it=null,go=0,Fn=0,cr=null,Ga=-1,qa=0;function de(){return(O&6)!==0?U():Ga!==-1?Ga:Ga=U()}function ft(e){return(e.mode&1)===0?1:(O&2)!==0&&Q!==0?Q&-Q:Yu.transition!==null?(qa===0&&(qa=hl()),qa):(e=M,e!==0||(e=window.event,e=e===void 0?16:xl(e.type)),e)}function Ie(e,t,n,a){if(50<Fn)throw Fn=0,cr=null,Error(v(185));sa(e,n,a),((O&2)===0||e!==Y)&&(e===Y&&((O&2)===0&&(Wo|=n),q===4&&rt(e,Q)),he(e,a),n===1&&O===0&&(t.mode&1)===0&&(un=U()+500,To&&kt()))}function he(e,t){var n=e.callbackNode;Qp(e,t);var a=Xa(e,e===Y?Q:0);if(a===0)n!==null&&$d(n),e.callbackNode=null,e.callbackPriority=0;else if(t=a&-a,e.callbackPriority!==t){if(n!=null&&$d(n),t===1)e.tag===0?Ku(Di.bind(null,e)):zl(Di.bind(null,e)),Vu(function(){(O&6)===0&&kt()}),n=null;else{switch(ml(a)){case 1:n=xr;break;case 4:n=pl;break;case 16:n=Qa;break;case 536870912:n=ul;break;default:n=Qa}n=Lc(n,Oc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Oc(e,t){if(Ga=-1,qa=0,(O&6)!==0)throw Error(v(327));var n=e.callbackNode;if(on()&&e.callbackNode!==n)return null;var a=Xa(e,e===Y?Q:0);if(a===0)return null;if((a&30)!==0||(a&e.expiredLanes)!==0||t)t=yo(e,a);else{t=a;var o=O;O|=2;var s=Mc();(Y!==e||Q!==t)&&(Ue=null,un=U()+500,Rt(e,t));do try{fh();break}catch(d){Nc(e,d)}while(!0);Ir(),mo.current=s,O=o,V!==null?t=0:(Y=null,Q=0,t=q)}if(t!==0){if(t===2&&(o=Ls(e),o!==0&&(a=o,t=pr(e,o))),t===1)throw n=oa,Rt(e,0),rt(e,a),he(e,U()),n;if(t===6)rt(e,a);else{if(o=e.current.alternate,(a&30)===0&&!hh(o)&&(t=yo(e,a),t===2&&(s=Ls(e),s!==0&&(a=s,t=pr(e,s))),t===1))throw n=oa,Rt(e,0),rt(e,a),he(e,U()),n;switch(e.finishedWork=o,e.finishedLanes=a,t){case 0:case 1:throw Error(v(345));case 2:Pt(e,le,Ue);break;case 3:if(rt(e,a),(a&130023424)===a&&(t=Kr+500-U(),10<t)){if(Xa(e,0)!==0)break;if(o=e.suspendedLanes,(o&a)!==a){de(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Gs(Pt.bind(null,e,le,Ue),t);break}Pt(e,le,Ue);break;case 4:if(rt(e,a),(a&4194240)===a)break;for(t=e.eventTimes,o=-1;0<a;){var r=31-Me(a);s=1<<r,r=t[r],r>o&&(o=r),a&=~s}if(a=o,a=U()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*uh(a/1960))-a,10<a){e.timeoutHandle=Gs(Pt.bind(null,e,le,Ue),a);break}Pt(e,le,Ue);break;case 5:Pt(e,le,Ue);break;default:throw Error(v(329))}}}return he(e,U()),e.callbackNode===n?Oc.bind(null,e):null}function pr(e,t){var n=Dn;return e.current.memoizedState.isDehydrated&&(Rt(e,t).flags|=256),e=yo(e,t),e!==2&&(t=le,le=n,t!==null&&ur(t)),e}function ur(e){le===null?le=e:le.push.apply(le,e)}function hh(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var a=0;a<n.length;a++){var o=n[a],s=o.getSnapshot;o=o.value;try{if(!je(s(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function rt(e,t){for(t&=~$r,t&=~Wo,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Me(t),a=1<<n;e[n]=-1,t&=~a}}function Di(e){if((O&6)!==0)throw Error(v(327));on();var t=Xa(e,0);if((t&1)===0)return he(e,U()),null;var n=yo(e,t);if(e.tag!==0&&n===2){var a=Ls(e);a!==0&&(t=a,n=pr(e,a))}if(n===1)throw n=oa,Rt(e,0),rt(e,t),he(e,U()),n;if(n===6)throw Error(v(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Pt(e,le,Ue),he(e,U()),null}function Yr(e,t){var n=O;O|=1;try{return e(t)}finally{O=n,O===0&&(un=U()+500,To&&kt())}}function At(e){it!==null&&it.tag===0&&(O&6)===0&&on();var t=O;O|=1;var n=Te.transition,a=M;try{if(Te.transition=null,M=1,e)return e()}finally{M=a,Te.transition=n,O=t,(O&6)===0&&kt()}}function Jr(){me=Xt.current,L(Xt)}function Rt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Uu(n)),V!==null)for(n=V.return;n!==null;){var a=n;switch(Or(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&ao();break;case 3:cn(),L(pe),L(oe),zr();break;case 5:Br(a);break;case 4:cn();break;case 13:L(z);break;case 19:L(z);break;case 10:jr(a.type._context);break;case 22:case 23:Jr()}n=n.return}if(Y=e,V=e=gt(e.current,null),Q=me=t,q=0,oa=null,$r=Wo=jt=0,le=Dn=null,Ct!==null){for(t=0;t<Ct.length;t++)if(n=Ct[t],a=n.interleaved,a!==null){n.interleaved=null;var o=a.next,s=n.pending;if(s!==null){var r=s.next;s.next=o,a.next=r}n.pending=a}Ct=null}return e}function Nc(e,t){do{var n=V;try{if(Ir(),Ha.current=ho,uo){for(var a=D.memoizedState;a!==null;){var o=a.queue;o!==null&&(o.pending=null),a=a.next}uo=!1}if(It=0,K=G=D=null,Bn=!1,ta=0,qr.current=null,n===null||n.return===null){q=1,oa=t,V=null;break}e:{var s=e,r=n.return,d=n,i=t;if(t=Q,d.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){var p=i,m=d,f=m.tag;if((m.mode&1)===0&&(f===0||f===11||f===15)){var g=m.alternate;g?(m.updateQueue=g.updateQueue,m.memoizedState=g.memoizedState,m.lanes=g.lanes):(m.updateQueue=null,m.memoizedState=null)}var y=Ci(r);if(y!==null){y.flags&=-257,Wi(y,r,d,s,t),y.mode&1&&Ei(s,p,t),t=y,i=p;var k=t.updateQueue;if(k===null){var w=new Set;w.add(i),t.updateQueue=w}else k.add(i);break e}else{if((t&1)===0){Ei(s,p,t),Qr();break e}i=Error(v(426))}}else if(B&&d.mode&1){var R=Ci(r);if(R!==null){(R.flags&65536)===0&&(R.flags|=256),Wi(R,r,d,s,t),Nr(pn(i,d));break e}}s=i=pn(i,d),q!==4&&(q=2),Dn===null?Dn=[s]:Dn.push(s),s=r;do{switch(s.tag){case 3:s.flags|=65536,t&=-t,s.lanes|=t;var c=mc(s,i,t);xi(s,c);break e;case 1:d=i;var l=s.type,u=s.stateNode;if((s.flags&128)===0&&(typeof l.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(mt===null||!mt.has(u)))){s.flags|=65536,t&=-t,s.lanes|=t;var b=fc(s,d,t);xi(s,b);break e}}s=s.return}while(s!==null)}jc(n)}catch(P){t=P,V===n&&n!==null&&(V=n=n.return);continue}break}while(!0)}function Mc(){var e=mo.current;return mo.current=ho,e===null?ho:e}function Qr(){(q===0||q===3||q===2)&&(q=4),Y===null||(jt&268435455)===0&&(Wo&268435455)===0||rt(Y,Q)}function yo(e,t){var n=O;O|=2;var a=Mc();(Y!==e||Q!==t)&&(Ue=null,Rt(e,t));do try{mh();break}catch(o){Nc(e,o)}while(!0);if(Ir(),O=n,mo.current=a,V!==null)throw Error(v(261));return Y=null,Q=0,q}function mh(){for(;V!==null;)Ic(V)}function fh(){for(;V!==null&&!Hp();)Ic(V)}function Ic(e){var t=_c(e.alternate,e,me);e.memoizedProps=e.pendingProps,t===null?jc(e):V=t,qr.current=null}function jc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=dh(n,t,me),n!==null){V=n;return}}else{if(n=ih(n,t),n!==null){n.flags&=32767,V=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{q=6,V=null;return}}if(t=t.sibling,t!==null){V=t;return}V=t=e}while(t!==null);q===0&&(q=5)}function Pt(e,t,n){var a=M,o=Te.transition;try{Te.transition=null,M=1,gh(e,t,n,a)}finally{Te.transition=o,M=a}return null}function gh(e,t,n,a){do on();while(it!==null);if((O&6)!==0)throw Error(v(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(v(177));e.callbackNode=null,e.callbackPriority=0;var s=n.lanes|n.childLanes;if(Xp(e,s),e===Y&&(V=Y=null,Q=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||La||(La=!0,Lc(Qa,function(){return on(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=Te.transition,Te.transition=null;var r=M;M=1;var d=O;O|=4,qr.current=null,ch(e,n),Wc(n,e),Bu(Us),Za=!!Hs,Us=Hs=null,e.current=n,ph(n,e,o),Up(),O=d,M=r,Te.transition=s}else e.current=n;if(La&&(La=!1,it=e,go=o),s=e.pendingLanes,s===0&&(mt=null),qp(n.stateNode,a),he(e,U()),t!==null)for(a=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],a(o.value,{componentStack:o.stack,digest:o.digest});if(fo)throw fo=!1,e=lr,lr=null,e;return(go&1)!==0&&e.tag!==0&&on(),s=e.pendingLanes,(s&1)!==0?e===cr?Fn++:(Fn=0,cr=e):Fn=0,kt(),null}function on(){if(it!==null){var e=ml(go),t=Te.transition,n=M;try{if(Te.transition=null,M=16>e?16:e,it===null)var a=!1;else{if(e=it,it=null,go=0,(O&6)!==0)throw Error(v(331));var o=O;for(O|=4,S=e.current;S!==null;){var s=S,r=s.child;if((S.flags&16)!==0){var d=s.deletions;if(d!==null){for(var i=0;i<d.length;i++){var p=d[i];for(S=p;S!==null;){var m=S;switch(m.tag){case 0:case 11:case 15:zn(8,m,s)}var f=m.child;if(f!==null)f.return=m,S=f;else for(;S!==null;){m=S;var g=m.sibling,y=m.return;if(Pc(m),m===p){S=null;break}if(g!==null){g.return=y,S=g;break}S=y}}}var k=s.alternate;if(k!==null){var w=k.child;if(w!==null){k.child=null;do{var R=w.sibling;w.sibling=null,w=R}while(w!==null)}}S=s}}if((s.subtreeFlags&2064)!==0&&r!==null)r.return=s,S=r;else e:for(;S!==null;){if(s=S,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:zn(9,s,s.return)}var c=s.sibling;if(c!==null){c.return=s.return,S=c;break e}S=s.return}}var l=e.current;for(S=l;S!==null;){r=S;var u=r.child;if((r.subtreeFlags&2064)!==0&&u!==null)u.return=r,S=u;else e:for(r=l;S!==null;){if(d=S,(d.flags&2048)!==0)try{switch(d.tag){case 0:case 11:case 15:Co(9,d)}}catch(P){H(d,d.return,P)}if(d===r){S=null;break e}var b=d.sibling;if(b!==null){b.return=d.return,S=b;break e}S=d.return}}if(O=o,kt(),ze&&typeof ze.onPostCommitFiberRoot=="function")try{ze.onPostCommitFiberRoot(bo,e)}catch{}a=!0}return a}finally{M=n,Te.transition=t}}return!1}function Fi(e,t,n){t=pn(n,t),t=mc(e,t,1),e=ht(e,t,1),t=de(),e!==null&&(sa(e,1,t),he(e,t))}function H(e,t,n){if(e.tag===3)Fi(e,e,n);else for(;t!==null;){if(t.tag===3){Fi(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(mt===null||!mt.has(a))){e=pn(n,e),e=fc(t,e,1),t=ht(t,e,1),e=de(),t!==null&&(sa(t,1,e),he(t,e));break}}t=t.return}}function yh(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),t=de(),e.pingedLanes|=e.suspendedLanes&n,Y===e&&(Q&n)===n&&(q===4||q===3&&(Q&130023424)===Q&&500>U()-Kr?Rt(e,0):$r|=n),he(e,t)}function Ac(e,t){t===0&&((e.mode&1)===0?t=1:(t=Sa,Sa<<=1,(Sa&130023424)===0&&(Sa=4194304)));var n=de();e=Je(e,t),e!==null&&(sa(e,t,n),he(e,n))}function vh(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ac(e,n)}function bh(e,t){var n=0;switch(e.tag){case 13:var a=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:a=e.stateNode;break;default:throw Error(v(314))}a!==null&&a.delete(t),Ac(e,n)}var _c;_c=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||pe.current)ce=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return ce=!1,rh(e,t,n);ce=(e.flags&131072)!==0}else ce=!1,B&&(t.flags&1048576)!==0&&Dl(t,ro,t.index);switch(t.lanes=0,t.tag){case 2:var a=t.type;Va(e,t),e=t.pendingProps;var o=rn(t,oe.current);an(t,n),o=Fr(null,t,a,e,o,n);var s=Hr();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ue(a)?(s=!0,oo(t)):s=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,_r(t),o.updater=Eo,t.stateNode=o,o._reactInternals=t,Xs(t,a,e,n),t=tr(null,t,a,!0,s,n)):(t.tag=0,B&&s&&Rr(t),re(null,t,o,n),t=t.child),t;case 16:a=t.elementType;e:{switch(Va(e,t),e=t.pendingProps,o=a._init,a=o(a._payload),t.type=a,o=t.tag=kh(a),e=Re(a,e),o){case 0:t=er(null,t,a,e,n);break e;case 1:t=Ni(null,t,a,e,n);break e;case 11:t=Ri(null,t,a,e,n);break e;case 14:t=Oi(null,t,a,Re(a.type,e),n);break e}throw Error(v(306,a,""))}return t;case 0:return a=t.type,o=t.pendingProps,o=t.elementType===a?o:Re(a,o),er(e,t,a,o,n);case 1:return a=t.type,o=t.pendingProps,o=t.elementType===a?o:Re(a,o),Ni(e,t,a,o,n);case 3:e:{if(bc(t),e===null)throw Error(v(387));a=t.pendingProps,s=t.memoizedState,o=s.element,ql(e,t),co(t,a,null,n);var r=t.memoizedState;if(a=r.element,s.isDehydrated)if(s={element:a,isDehydrated:!1,cache:r.cache,pendingSuspenseBoundaries:r.pendingSuspenseBoundaries,transitions:r.transitions},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){o=pn(Error(v(423)),t),t=Mi(e,t,a,n,o);break e}else if(a!==o){o=pn(Error(v(424)),t),t=Mi(e,t,a,n,o);break e}else for(fe=ut(t.stateNode.containerInfo.firstChild),ge=t,B=!0,Ne=null,n=Vl(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(dn(),a===o){t=Qe(e,t,n);break e}re(e,t,a,n)}t=t.child}return t;case 5:return $l(t),e===null&&Ys(t),a=t.type,o=t.pendingProps,s=e!==null?e.memoizedProps:null,r=o.children,Vs(a,o)?r=null:s!==null&&Vs(a,s)&&(t.flags|=32),vc(e,t),re(e,t,r,n),t.child;case 6:return e===null&&Ys(t),null;case 13:return xc(e,t,n);case 4:return Lr(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=ln(t,null,a,n):re(e,t,a,n),t.child;case 11:return a=t.type,o=t.pendingProps,o=t.elementType===a?o:Re(a,o),Ri(e,t,a,o,n);case 7:return re(e,t,t.pendingProps,n),t.child;case 8:return re(e,t,t.pendingProps.children,n),t.child;case 12:return re(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(a=t.type._context,o=t.pendingProps,s=t.memoizedProps,r=o.value,A(io,a._currentValue),a._currentValue=r,s!==null)if(je(s.value,r)){if(s.children===o.children&&!pe.current){t=Qe(e,t,n);break e}}else for(s=t.child,s!==null&&(s.return=t);s!==null;){var d=s.dependencies;if(d!==null){r=s.child;for(var i=d.firstContext;i!==null;){if(i.context===a){if(s.tag===1){i=$e(-1,n&-n),i.tag=2;var p=s.updateQueue;if(p!==null){p=p.shared;var m=p.pending;m===null?i.next=i:(i.next=m.next,m.next=i),p.pending=i}}s.lanes|=n,i=s.alternate,i!==null&&(i.lanes|=n),Js(s.return,n,t),d.lanes|=n;break}i=i.next}}else if(s.tag===10)r=s.type===t.type?null:s.child;else if(s.tag===18){if(r=s.return,r===null)throw Error(v(341));r.lanes|=n,d=r.alternate,d!==null&&(d.lanes|=n),Js(r,n,t),r=s.sibling}else r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===t){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}re(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,a=t.pendingProps.children,an(t,n),o=Pe(o),a=a(o),t.flags|=1,re(e,t,a,n),t.child;case 14:return a=t.type,o=Re(a,t.pendingProps),o=Re(a.type,o),Oi(e,t,a,o,n);case 15:return gc(e,t,t.type,t.pendingProps,n);case 17:return a=t.type,o=t.pendingProps,o=t.elementType===a?o:Re(a,o),Va(e,t),t.tag=1,ue(a)?(e=!0,oo(t)):e=!1,an(t,n),hc(t,a,o),Xs(t,a,o,n),tr(null,t,a,!0,e,n);case 19:return kc(e,t,n);case 22:return yc(e,t,n)}throw Error(v(156,t.tag))};function Lc(e,t){return cl(e,t)}function xh(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Se(e,t,n,a){return new xh(e,t,n,a)}function Xr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function kh(e){if(typeof e=="function")return Xr(e)?1:0;if(e!=null){if(e=e.$$typeof,e===yr)return 11;if(e===vr)return 14}return 2}function gt(e,t){var n=e.alternate;return n===null?(n=Se(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function $a(e,t,n,a,o,s){var r=2;if(a=e,typeof e=="function")Xr(e)&&(r=1);else if(typeof e=="string")r=5;else e:switch(e){case Ht:return Ot(n.children,o,s,t);case gr:r=8,o|=8;break;case ws:return e=Se(12,n,t,o|2),e.elementType=ws,e.lanes=s,e;case Ss:return e=Se(13,n,t,o),e.elementType=Ss,e.lanes=s,e;case Ts:return e=Se(19,n,t,o),e.elementType=Ts,e.lanes=s,e;case $i:return Ro(n,o,s,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Gi:r=10;break e;case qi:r=9;break e;case yr:r=11;break e;case vr:r=14;break e;case at:r=16,a=null;break e}throw Error(v(130,e==null?e:typeof e,""))}return t=Se(r,n,t,o),t.elementType=e,t.type=a,t.lanes=s,t}function Ot(e,t,n,a){return e=Se(7,e,a,t),e.lanes=n,e}function Ro(e,t,n,a){return e=Se(22,e,a,t),e.elementType=$i,e.lanes=n,e.stateNode={isHidden:!1},e}function bs(e,t,n){return e=Se(6,e,null,t),e.lanes=n,e}function xs(e,t,n){return t=Se(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function wh(e,t,n,a,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=as(0),this.expirationTimes=as(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=as(0),this.identifierPrefix=a,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Zr(e,t,n,a,o,s,r,d,i){return e=new wh(e,t,n,d,i),t===1?(t=1,s===!0&&(t|=8)):t=0,s=Se(3,null,null,t),e.current=s,s.stateNode=e,s.memoizedState={element:a,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},_r(s),e}function Sh(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ft,key:a==null?null:""+a,children:e,containerInfo:t,implementation:n}}function Bc(e){if(!e)return vt;e=e._reactInternals;e:{if(Lt(e)!==e||e.tag!==1)throw Error(v(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ue(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(v(171))}if(e.tag===1){var n=e.type;if(ue(n))return Bl(e,n,t)}return t}function zc(e,t,n,a,o,s,r,d,i){return e=Zr(n,a,!0,e,o,s,r,d,i),e.context=Bc(null),n=e.current,a=de(),o=ft(n),s=$e(a,o),s.callback=t!=null?t:null,ht(n,s,o),e.current.lanes=o,sa(e,o,a),he(e,a),e}function Oo(e,t,n,a){var o=t.current,s=de(),r=ft(o);return n=Bc(n),t.context===null?t.context=n:t.pendingContext=n,t=$e(s,r),t.payload={element:e},a=a===void 0?null:a,a!==null&&(t.callback=a),e=ht(o,t,r),e!==null&&(Ie(e,o,r,s),Fa(e,o,r)),r}function vo(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Hi(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ed(e,t){Hi(e,t),(e=e.alternate)&&Hi(e,t)}function Th(){return null}var Dc=typeof reportError=="function"?reportError:function(e){console.error(e)};function td(e){this._internalRoot=e}No.prototype.render=td.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(v(409));Oo(e,t,null,null)};No.prototype.unmount=td.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;At(function(){Oo(null,e,null,null)}),t[Ye]=null}};function No(e){this._internalRoot=e}No.prototype.unstable_scheduleHydration=function(e){if(e){var t=yl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<st.length&&t!==0&&t<st[n].priority;n++);st.splice(n,0,e),n===0&&bl(e)}};function nd(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Mo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Ui(){}function Ph(e,t,n,a,o){if(o){if(typeof a=="function"){var s=a;a=function(){var p=vo(r);s.call(p)}}var r=zc(t,a,e,0,null,!1,!1,"",Ui);return e._reactRootContainer=r,e[Ye]=r.current,Jn(e.nodeType===8?e.parentNode:e),At(),r}for(;o=e.lastChild;)e.removeChild(o);if(typeof a=="function"){var d=a;a=function(){var p=vo(i);d.call(p)}}var i=Zr(e,0,!1,null,null,!1,!1,"",Ui);return e._reactRootContainer=i,e[Ye]=i.current,Jn(e.nodeType===8?e.parentNode:e),At(function(){Oo(t,i,n,a)}),i}function Io(e,t,n,a,o){var s=n._reactRootContainer;if(s){var r=s;if(typeof o=="function"){var d=o;o=function(){var i=vo(r);d.call(i)}}Oo(t,r,e,o)}else r=Ph(n,t,e,o,a);return vo(r)}fl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Nn(t.pendingLanes);n!==0&&(kr(t,n|1),he(t,U()),(O&6)===0&&(un=U()+500,kt()))}break;case 13:At(function(){var a=Je(e,1);if(a!==null){var o=de();Ie(a,e,1,o)}}),ed(e,1)}};wr=function(e){if(e.tag===13){var t=Je(e,134217728);if(t!==null){var n=de();Ie(t,e,134217728,n)}ed(e,134217728)}};gl=function(e){if(e.tag===13){var t=ft(e),n=Je(e,t);if(n!==null){var a=de();Ie(n,e,t,a)}ed(e,t)}};yl=function(){return M};vl=function(e,t){var n=M;try{return M=e,t()}finally{M=n}};js=function(e,t,n){switch(t){case"input":if(Cs(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var o=So(a);if(!o)throw Error(v(90));Yi(a),Cs(a,o)}}}break;case"textarea":Qi(e,n);break;case"select":t=n.value,t!=null&&Zt(e,!!n.multiple,t,!1)}};ol=Yr;sl=At;var Eh={usingClientEntryPoint:!1,Events:[da,qt,So,nl,al,Yr]},Cn={findFiberByHostInstance:Et,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ch={bundleType:Cn.bundleType,version:Cn.version,rendererPackageName:Cn.rendererPackageName,rendererConfig:Cn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=il(e),e===null?null:e.stateNode},findFiberByHostInstance:Cn.findFiberByHostInstance||Th,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(Wn=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Wn.isDisabled&&Wn.supportsFiber))try{bo=Wn.inject(Ch),ze=Wn}catch{}var Wn;be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Eh;be.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!nd(t))throw Error(v(200));return Sh(e,t,null,n)};be.createRoot=function(e,t){if(!nd(e))throw Error(v(299));var n=!1,a="",o=Dc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Zr(e,1,!1,null,null,n,!1,a,o),e[Ye]=t.current,Jn(e.nodeType===8?e.parentNode:e),new td(t)};be.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(v(188)):(e=Object.keys(e).join(","),Error(v(268,e)));return e=il(t),e=e===null?null:e.stateNode,e};be.flushSync=function(e){return At(e)};be.hydrate=function(e,t,n){if(!Mo(t))throw Error(v(200));return Io(null,e,t,!0,n)};be.hydrateRoot=function(e,t,n){if(!nd(e))throw Error(v(405));var a=n!=null&&n.hydratedSources||null,o=!1,s="",r=Dc;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(r=n.onRecoverableError)),t=zc(t,null,e,1,n!=null?n:null,o,!1,s,r),e[Ye]=t.current,Jn(e),a)for(e=0;e<a.length;e++)n=a[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new No(t)};be.render=function(e,t,n){if(!Mo(t))throw Error(v(200));return Io(null,e,t,!1,n)};be.unmountComponentAtNode=function(e){if(!Mo(e))throw Error(v(40));return e._reactRootContainer?(At(function(){Io(null,null,e,!1,function(){e._reactRootContainer=null,e[Ye]=null})}),!0):!1};be.unstable_batchedUpdates=Yr;be.unstable_renderSubtreeIntoContainer=function(e,t,n,a){if(!Mo(n))throw Error(v(200));if(e==null||e._reactInternals===void 0)throw Error(v(38));return Io(e,t,n,!1,a)};be.version="18.3.1-next-f1338f8080-20240426"});var Vc=He((cm,Uc)=>{"use strict";function Hc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hc)}catch(e){console.error(e)}}Hc(),Uc.exports=Fc()});var qc=He(ad=>{"use strict";var Gc=Vc();ad.createRoot=Gc.createRoot,ad.hydrateRoot=Gc.hydrateRoot;var pm});var Qc=He(_o=>{"use strict";var Dh=ha(),Fh=Symbol.for("react.element"),Hh=Symbol.for("react.fragment"),Uh=Object.prototype.hasOwnProperty,Vh=Dh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Gh={key:!0,ref:!0,__self:!0,__source:!0};function Jc(e,t,n){var a,o={},s=null,r=null;n!==void 0&&(s=""+n),t.key!==void 0&&(s=""+t.key),t.ref!==void 0&&(r=t.ref);for(a in t)Uh.call(t,a)&&!Gh.hasOwnProperty(a)&&(o[a]=t[a]);if(e&&e.defaultProps)for(a in t=e.defaultProps,t)o[a]===void 0&&(o[a]=t[a]);return{$$typeof:Fh,type:e,key:s,ref:r,props:o,_owner:Vh.current}}_o.Fragment=Hh;_o.jsx=Jc;_o.jsxs=Jc});var cd=He((wm,Xc)=>{"use strict";Xc.exports=Qc()});var I=la(ha()),ep=la(qc());var Ze={cats:{start:["overview","quickstart","platforms","arch","structure"],integrate:["other","stacks","npm","plainjs","nodejs","php","examples"],data:["datalayout","live","outputs","data","api"],features:["embed","show","features","navigation","warehouses","gates","roads","fleet","flow","parking","stock","ui","colours"],tools:["designer","make"],operate:["server","tests","faq","credits"]},pages:{overview:{id:"overview",cat:"start",title:{en:"What this package is",si:"\u0DB8\u0DD9\u0DB8 package \u0D91\u0D9A \u0DB8\u0DDC\u0D9A\u0D9A\u0DCA\u0DAF"},html:{en:`

<p class="lead">An embeddable warehouse map (plain JavaScript, no dependencies) plus a small Node.js server that simulates live data. It draws racks, bays, shelves and bins from JSON, shows employees, forklifts, robots and hand carts moving on real roads, runs picking and packing, and colours every bay by stock level.</p>

<div class="grid">
  <div class="card"><b><span>Map from JSON</span></b><span>3 sample warehouses: various sizes, outlines (rectangle, notched, L-shape) and rack designs.</span></div>
  <div class="card"><b><span>Live data</span></b><span>Server-Sent Events stream, REST API, or your own data pushed with POST.</span></div>
  <div class="card"><b><span>Real traffic rules</span></b><span>Go and come roads, keep-left or keep-right by country, junction queues, parking.</span></div>
  <div class="card"><b><span>Everything switchable</span></b><span>Show/hide variables, light and dark mode, stroke control, custom tooltips.</span></div>
</div>
<div class="warn"><span><b>Sample data is simulated.</b> Employees, forklifts, robots, stock quantities and gate counters are generated by the server until you push your own data.</span></div>
`,si:`


<p class="lead">\u0DB8\u0DD9\u0DBA \u0D94\u0DB6\u0DDA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0D9A\u0DA7 \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0D9C\u0DB6\u0DA9\u0DCF \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0D9A\u0DCA (\u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA JavaScript, \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DB4\u0DD0\u0D9A\u0DDA\u0DA2 \u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA \u0DB1\u0DD0\u0DAD) \u0DC3\u0DC4 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DBB\u0DB1 \u0D9A\u0DD4\u0DA9\u0DCF Node.js server \u0D91\u0D9A\u0D9A\u0DD2. Rack, bay, shelf, bin \u0DBA\u0DB1 \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD JSON \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0D87\u0DB3\u0DD9\u0DBA\u0DD2; \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA, forklifts, robots \u0DC3\u0DC4 hand carts \u0DC3\u0DD0\u0DB6\u0DD1 \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DB8\u0DAD \u0D9C\u0DB8\u0DB1\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2; picking \u0DC3\u0DC4 packing \u0D9A\u0DCA\u200D\u0DBB\u0DD2\u0DBA\u0DCF\u0DAD\u0DCA\u0DB8\u0D9A \u0DC0\u0DD9\u0DBA\u0DD2; \u0DC4\u0DD0\u0DB8 bay \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 \u0DAD\u0DDC\u0D9C \u0DB8\u0DA7\u0DCA\u0DA7\u0DB8 \u0D85\u0DB1\u0DD4\u0DC0 \u0DB4\u0DCF\u0DA7 \u0DC0\u0DD9\u0DBA\u0DD2.</p>
<div class="grid">
  <div class="card"><b><span>JSON \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8</span></b><span>\u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB \u0D9C\u0DB6\u0DA9\u0DCF 3\u0D9A\u0DCA: \u0DC0\u0DD2\u0DC0\u0DD2\u0DB0 \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB, \u0DC4\u0DD0\u0DA9 (\u0DC3\u0DD8\u0DA2\u0DD4\u0D9A\u0DDD\u0DAB\u0DCF\u0DC3\u0DCA\u200D\u0DBB, notch \u0DC3\u0DC4\u0DD2\u0DAD, L-\u0DC4\u0DD0\u0DA9) \u0DC3\u0DC4 rack \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB.</span></div>
  <div class="card"><b><span>\u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD</span></b><span>Server-Sent Events stream, REST API, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA \u0D94\u0DB6\u0DB8 POST \u0D9A\u0DBB\u0DB1 \u0DAF\u0DAD\u0DCA\u0DAD.</span></div>
  <div class="card"><b><span>\u0DC3\u0DD0\u0DB6\u0DD1 \u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1 \u0DB1\u0DD3\u0DAD\u0DD2</span></b><span>Go \u0DC3\u0DC4 come \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA, \u0DBB\u0DA7 \u0D85\u0DB1\u0DD4\u0DC0 \u0DC0\u0DB8\u0DCA/\u0DAF\u0D9A\u0DD4\u0DAB\u0DD4 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD, junction queue, parking.</span></div>
  <div class="card"><b><span>\u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD on/off \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A</span></b><span>Show/hide variables, light \u0DC3\u0DC4 dark mode, stroke \u0DB4\u0DCF\u0DBD\u0DB1\u0DBA, custom tooltips.</span></div>
</div>
<div class="warn"><span><b>\u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB \u0DAF\u0DAD\u0DCA\u0DAD \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA\u0D9A\u0DD2.</b> \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA, forklifts, robots, \u0DAD\u0DDC\u0D9C \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB \u0DC3\u0DC4 gate \u0D9C\u0DAB\u0DB1\u0DCA \u0D94\u0DB6\u0DDA\u0DB8 \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DC0\u0DB1 \u0DAD\u0DD9\u0D9A\u0DCA server \u0D91\u0D9A \u0DC0\u0DD2\u0DC3\u0DD2\u0DB1\u0DCA \u0DC3\u0DCF\u0DAF\u0DB1\u0DD4 \u0DBD\u0DB6\u0DBA\u0DD2.</span></div>
`}},quickstart:{id:"quickstart",cat:"start",title:{en:"Quick start",si:"\u0D89\u0D9A\u0DCA\u0DB8\u0DB1\u0DCA \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0DBA"},html:{en:`

<p><b>Requirement:</b> Node.js 18 or newer. There is nothing to install (<code>npm install</code> is not needed).</p>

<pre data-lang="term"><code>> cd warehouse-package
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<p>Then open:</p>
<table><tr><th>URL</th><th><span>What you see</span></th></tr>
<tr><td><code>http://127.0.0.1:5173/</code></td><td><span>The map only</span></td></tr>
<tr><td><code>http://127.0.0.1:5173/viewer/console.html</code></td><td><span>Admin console: fleet counts, rename, gates, picks, show/hide, traffic side, theme</span></td></tr>
<tr><td><code>http://127.0.0.1:5173/docs/</code></td><td><span>This documentation</span></td></tr></table>
<h3><span>Commands</span></h3>
<table><tr><th><span>Command</span></th><th><span>Purpose</span></th></tr>
<tr><td><code>npm start</code></td><td><span>Start the server (map, API, admin console, docs).</span></td></tr>
<tr><td><code>node scripts/live-server.js 8080</code></td><td><span>Use another port. <code>HOST=0.0.0.0</code> allows other machines.</span></td></tr>
<tr><td><code>npm run validate</code></td><td><span>Check all JSON data (sizes, aisles, gates, rooms, fleet, requirements).</span></td></tr>
<tr><td><code>npm run bundle</code> / <code>npm run build</code></td><td><span>Write <code>dist/warehouse-data.json</code> (build = validate + bundle).</span></td></tr>
<tr><td><code>node scripts/generate-data.js</code></td><td><span>Rebuild all sample data from the layout spec at the top of the script.</span></td></tr>
<tr><td><code>npm run check:live -- W1 80</code></td><td><span>With the server running: watch warehouse W1 for 80 s and check the traffic, picking and parking rules.</span></td></tr>
<tr><td><code>npm run check:fleet -- W1</code></td><td><span>With the server running: test the fleet, rename and traffic-side APIs.</span></td></tr></table>
`,si:`


<p><b>\u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA\u0DAD\u0DCF\u0DC0:</b> Node.js 18 \u0DC4\u0DDD \u0D8A\u0DA7 \u0DC0\u0DD0\u0DA9\u0DD2. \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA install \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 \u0DB1\u0DD0\u0DAD (<code>npm install</code> \u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA \u0DB1\u0DD0\u0DAD).</p>
<pre data-lang="term"><code>> cd warehouse-package
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<p>\u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1:</p>
<table><tr><th>URL</th><th><span>\u0DB4\u0DD9\u0DB1\u0DD9\u0DB1 \u0DAF\u0DDA</span></th></tr>
<tr><td><code>http://127.0.0.1:5173/</code></td><td><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DB8\u0DAB\u0DD2</span></td></tr>
<tr><td><code>http://127.0.0.1:5173/viewer/console.html</code></td><td><span>Admin console: fleet \u0D9C\u0DAB\u0DB1\u0DCA, \u0DB1\u0DB8\u0DCA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8, gates, picks, show/hide, \u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD, theme</span></td></tr>
<tr><td><code>http://127.0.0.1:5173/docs/</code></td><td><span>\u0DB8\u0DD9\u0DB8 \u0DBD\u0DDA\u0D9B\u0DB1\u0DBA</span></td></tr></table>
<h3><span>\u0DC0\u0DD2\u0DB0\u0DCF\u0DB1</span></h3>
<table><tr><th><span>\u0DC0\u0DD2\u0DB0\u0DCF\u0DB1\u0DBA</span></th><th><span>\u0D9A\u0DCF\u0DBB\u0DCA\u0DBA\u0DBA</span></th></tr>
<tr><td><code>npm start</code></td><td><span>Server \u0D91\u0D9A \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DD3 (\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8, API, admin console, docs).</span></td></tr>
<tr><td><code>node scripts/live-server.js 8080</code></td><td><span>\u0DC0\u0DD9\u0DB1\u0DAD\u0DCA port \u0D91\u0D9A\u0D9A\u0DCA. <code>HOST=0.0.0.0</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DBA\u0DB1\u0DCA\u0DAD\u0DCA\u200D\u0DBB\u0DC0\u0DBD\u0DA7 \u0D89\u0DA9 \u0DAF\u0DD9\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>npm run validate</code></td><td><span>\u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 JSON \u0DAF\u0DAD\u0DCA\u0DAD \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2 (\u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB, aisles, gates, \u0D9A\u0DCF\u0DB8\u0DBB, fleet, \u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA\u0DAD\u0DCF).</span></td></tr>
<tr><td><code>npm run bundle</code> / <code>npm run build</code></td><td><span><code>dist/warehouse-data.json</code> \u0DBD\u0DD2\u0DBA\u0DBA\u0DD2 (build = validate + bundle).</span></td></tr>
<tr><td><code>node scripts/generate-data.js</code></td><td><span>Script \u0D91\u0D9A\u0DDA \u0D89\u0DC4\u0DC5 \u0D87\u0DAD\u0DD2 layout spec \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB \u0DAF\u0DAD\u0DCA\u0DAD \u0DB1\u0DD0\u0DC0\u0DAD \u0DC3\u0DCF\u0DAF\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>npm run check:live -- W1 80</code></td><td><span>Server \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DB1 \u0DC0\u0DD2\u0DA7: W1 \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB 80\u0D9A\u0DCA \u0DB1\u0DBB\u0DB9\u0DCF \u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1, picking, parking \u0DB1\u0DD3\u0DAD\u0DD2 \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>npm run check:fleet -- W1</code></td><td><span>Server \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DB1 \u0DC0\u0DD2\u0DA7: fleet, rename \u0DC3\u0DC4 \u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1-\u0DB4\u0DD0\u0DAD\u0DCA\u0DAD API \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr></table>
`}},platforms:{id:"platforms",cat:"start",title:{en:"Windows, Linux and macOS",si:"Windows, Linux \u0DC3\u0DC4 macOS"},html:{en:`

<p>The package runs the same on all three systems: only Node.js 18+ is needed. Pick your system (your own is selected automatically).</p>

<div class="tabs" data-os="1">
<div class="tablist"><button type="button">Windows</button><button type="button">Linux</button><button type="button">macOS</button></div>

<div class="tabpanel">
<h4><span>1. Install Node.js and run</span></h4>
<pre data-lang="term"><code>> winget install OpenJS.NodeJS.LTS
> node --version
v22.11.0
> cd C:\\apps\\warehouse-package
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<p>No <code>winget</code>? Download the LTS installer from nodejs.org. Open a <b>new</b> PowerShell window after installing so <code>node</code> is found.</p>

<h4><span>2. Another port, or reachable from other computers</span></h4>
<pre data-lang="term"><code>> $env:PORT = 8080; $env:HOST = "0.0.0.0"; npm start
# Command Prompt (cmd) instead of PowerShell:
#   set PORT=8080 && set HOST=0.0.0.0 && npm start
# open the firewall (PowerShell as Administrator):
> New-NetFirewallRule -DisplayName "Warehouse map" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow</code></pre>
<h4><span>3. Start it automatically when Windows starts</span></h4>
<pre data-lang="term"><code>> schtasks /Create /TN "WarehouseMap" /SC ONSTART /RU SYSTEM /RL HIGHEST /TR "cmd /c cd /d C:\\apps\\warehouse-package && set PORT=8080 && set HOST=0.0.0.0 && node scripts\\live-server.js"
SUCCESS: The scheduled task "WarehouseMap" has been successfully created.
> schtasks /Run /TN "WarehouseMap"</code></pre>
<h4><span>4. Port already in use</span></h4>
<pre data-lang="term"><code>> netstat -ano | findstr :5173
  TCP    127.0.0.1:5173    0.0.0.0:0    LISTENING    14320
> taskkill /PID 14320 /F</code></pre>
</div>

<div class="tabpanel">
<h4><span>1. Install Node.js and run</span></h4>
<pre data-lang="bash"><code>$ curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
$ sudo apt install -y nodejs
$ node --version
v22.11.0
$ cd ~/warehouse-package
$ npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<p>Fedora / RHEL: <code>sudo dnf install nodejs</code>. Any distribution: use <code>nvm</code> (<code>nvm install 22</code>).</p>

<h4><span>2. Another port, or reachable from other computers</span></h4>
<pre data-lang="bash"><code>$ PORT=8080 HOST=0.0.0.0 npm start
# open the firewall (Ubuntu / Debian)
$ sudo ufw allow 8080/tcp
# Fedora / RHEL
$ sudo firewall-cmd --add-port=8080/tcp --permanent &amp;&amp; sudo firewall-cmd --reload</code></pre>
<h4><span>3. Run it as a service (systemd)</span></h4>
<pre data-lang="ini" data-file="/etc/systemd/system/warehouse-map.service"><code>[Unit]
Description=Warehouse map server
After=network.target

[Service]
WorkingDirectory=/opt/warehouse-package
Environment=PORT=8080
Environment=HOST=0.0.0.0
ExecStart=/usr/bin/node scripts/live-server.js
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target</code></pre>
<pre data-lang="bash"><code>$ sudo systemctl daemon-reload
$ sudo systemctl enable --now warehouse-map
$ sudo systemctl status warehouse-map
$ journalctl -u warehouse-map -f</code></pre>
<h4><span>4. Port already in use</span></h4>
<pre data-lang="bash"><code>$ lsof -i :5173
node    2210 you   20u  IPv4  TCP 127.0.0.1:5173 (LISTEN)
$ kill 2210</code></pre>
</div>

<div class="tabpanel">
<h4><span>1. Install Node.js and run</span></h4>
<pre data-lang="zsh"><code>$ brew install node
$ node --version
v22.11.0
$ cd ~/warehouse-package
$ npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<p>No Homebrew? Install the macOS package from nodejs.org, or use <code>nvm</code>.</p>

<h4><span>2. Another port, or reachable from other computers</span></h4>
<pre data-lang="zsh"><code>$ PORT=8080 HOST=0.0.0.0 npm start
# macOS asks "Allow incoming network connections?" the first time: choose Allow
# (System Settings > Network > Firewall > Options, if you need to change it later)</code></pre>
<h4><span>3. Start it at login (launchd)</span></h4>
<pre data-lang="html" data-file="~/Library/LaunchAgents/com.example.warehouse-map.plist"><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;plist version="1.0"&gt;
&lt;dict&gt;
  &lt;key&gt;Label&lt;/key&gt;&lt;string&gt;com.example.warehouse-map&lt;/string&gt;
  &lt;key&gt;WorkingDirectory&lt;/key&gt;&lt;string&gt;/Users/you/warehouse-package&lt;/string&gt;
  &lt;key&gt;ProgramArguments&lt;/key&gt;
  &lt;array&gt;&lt;string&gt;/opt/homebrew/bin/node&lt;/string&gt;&lt;string&gt;scripts/live-server.js&lt;/string&gt;&lt;/array&gt;
  &lt;key&gt;EnvironmentVariables&lt;/key&gt;&lt;dict&gt;&lt;key&gt;PORT&lt;/key&gt;&lt;string&gt;8080&lt;/string&gt;&lt;/dict&gt;
  &lt;key&gt;RunAtLoad&lt;/key&gt;&lt;true/&gt;
  &lt;key&gt;KeepAlive&lt;/key&gt;&lt;true/&gt;
&lt;/dict&gt;
&lt;/plist&gt;</code></pre>
<pre data-lang="zsh"><code>$ launchctl load ~/Library/LaunchAgents/com.example.warehouse-map.plist
$ launchctl list | grep warehouse</code></pre>
<h4><span>4. Port already in use</span></h4>
<pre data-lang="zsh"><code>$ lsof -i :5173
$ kill &lt;PID&gt;</code></pre>
</div>
</div>
<h3><span>Any system: Docker and a reverse proxy</span></h3>
<pre data-lang="docker" data-file="Dockerfile"><code># Dockerfile (put it in the package folder)
FROM node:22-alpine
WORKDIR /app
COPY . .
ENV PORT=8080 HOST=0.0.0.0
EXPOSE 8080
CMD ["node", "scripts/live-server.js"]</code></pre>
<pre data-lang="bash"><code>$ docker build -t warehouse-map .
$ docker run -d --name warehouse-map -p 8080:8080 warehouse-map</code></pre>
<p>Behind nginx the live stream must not be buffered, or the map looks frozen:</p>

<pre data-lang="nginx" data-file="/etc/nginx/conf.d/warehouse.conf"><code>server {
  listen 80;
  server_name warehouse.example.com;
  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_buffering off;          # needed for /api/stream (Server-Sent Events)
    proxy_read_timeout 1h;
  }
}</code></pre>
`,si:`


<p>Package \u0D91\u0D9A \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2 \u0DAD\u0DD4\u0DB1\u0DDA\u0DB8 \u0D91\u0D9A\u0DC3\u0DDA \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DDA: Node.js 18+ \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0D95\u0DB1. \u0D94\u0DB6\u0DDA \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA \u0DAD\u0DDD\u0DBB\u0DB1\u0DCA\u0DB1 (\u0D94\u0DB6\u0DDA\u0DB8 \u0D91\u0D9A \u0DC3\u0DCA\u0DC0\u0DBA\u0D82\u0D9A\u0DCA\u200D\u0DBB\u0DD3\u0DBA\u0DC0 \u0DAD\u0DDD\u0DBB\u0DBA\u0DD2).</p>
<div class="tabs" data-os="1">
<div class="tablist"><button type="button">Windows</button><button type="button">Linux</button><button type="button">macOS</button></div>

<div class="tabpanel">
<h4><span>1. Node.js install \u0D9A\u0DBB \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1</span></h4>
<pre data-lang="term"><code>> winget install OpenJS.NodeJS.LTS
> node --version
v22.11.0
> cd C:\\apps\\warehouse-package
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>

<p><code>winget</code> \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA nodejs.org \u0DC0\u0DD9\u0DAD\u0DD2\u0DB1\u0DCA LTS installer \u0D91\u0D9A download \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. Install \u0D9A\u0DC5 \u0DB4\u0DC3\u0DD4 <code>node</code> \u0DC4\u0DB3\u0DD4\u0DB1\u0DCF\u0D9C\u0DD0\u0DB1\u0DD3\u0DB8\u0DA7 <b>\u0D85\u0DBD\u0DD4\u0DAD\u0DCA</b> PowerShell window \u0D91\u0D9A\u0D9A\u0DCA \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</p>
<h4><span>2. \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA port \u0D91\u0D9A\u0D9A\u0DCA, \u0DC4\u0DDD \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DB4\u0DBB\u0DD2\u0D9C\u0DAB\u0D9A\u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC5\u0D9F\u0DCF\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2</span></h4>
<pre data-lang="term"><code>> $env:PORT = 8080; $env:HOST = "0.0.0.0"; npm start
# Command Prompt (cmd) instead of PowerShell:
#   set PORT=8080 && set HOST=0.0.0.0 && npm start
# open the firewall (PowerShell as Administrator):
> New-NetFirewallRule -DisplayName "Warehouse map" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow</code></pre>
<h4><span>3. Windows \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DCA\u0DB1\u0DCF \u0DC0\u0DD2\u0DA7 \u0DC3\u0DCA\u0DC0\u0DBA\u0D82\u0D9A\u0DCA\u200D\u0DBB\u0DD3\u0DBA\u0DC0 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA</span></h4>
<pre data-lang="term"><code>> schtasks /Create /TN "WarehouseMap" /SC ONSTART /RU SYSTEM /RL HIGHEST /TR "cmd /c cd /d C:\\apps\\warehouse-package && set PORT=8080 && set HOST=0.0.0.0 && node scripts\\live-server.js"
SUCCESS: The scheduled task "WarehouseMap" has been successfully created.
> schtasks /Run /TN "WarehouseMap"</code></pre>
<h4><span>4. Port \u0D91\u0D9A \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA\u0DDA</span></h4>
<pre data-lang="term"><code>> netstat -ano | findstr :5173
  TCP    127.0.0.1:5173    0.0.0.0:0    LISTENING    14320
> taskkill /PID 14320 /F</code></pre>
</div>

<div class="tabpanel">
<h4><span>1. Node.js install \u0D9A\u0DBB \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1</span></h4>
<pre data-lang="bash"><code>$ curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
$ sudo apt install -y nodejs
$ node --version
v22.11.0
$ cd ~/warehouse-package
$ npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>

<p>Fedora / RHEL: <code>sudo dnf install nodejs</code>. \u0D95\u0DB1\u0DD1\u0DB8 distribution \u0D91\u0D9A\u0D9A: <code>nvm</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (<code>nvm install 22</code>).</p>
<h4><span>2. \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA port \u0D91\u0D9A\u0D9A\u0DCA, \u0DC4\u0DDD \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DB4\u0DBB\u0DD2\u0D9C\u0DAB\u0D9A\u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC5\u0D9F\u0DCF\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2</span></h4>
<pre data-lang="bash"><code>$ PORT=8080 HOST=0.0.0.0 npm start
# open the firewall (Ubuntu / Debian)
$ sudo ufw allow 8080/tcp
# Fedora / RHEL
$ sudo firewall-cmd --add-port=8080/tcp --permanent &amp;&amp; sudo firewall-cmd --reload</code></pre>
<h4><span>3. Service \u0D91\u0D9A\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA (systemd)</span></h4>
<pre data-lang="ini" data-file="/etc/systemd/system/warehouse-map.service"><code>[Unit]
Description=Warehouse map server
After=network.target

[Service]
WorkingDirectory=/opt/warehouse-package
Environment=PORT=8080
Environment=HOST=0.0.0.0
ExecStart=/usr/bin/node scripts/live-server.js
Restart=always
User=www-data

[Install]
WantedBy=multi-user.target</code></pre>
<pre data-lang="bash"><code>$ sudo systemctl daemon-reload
$ sudo systemctl enable --now warehouse-map
$ sudo systemctl status warehouse-map
$ journalctl -u warehouse-map -f</code></pre>
<h4><span>4. Port \u0D91\u0D9A \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA\u0DDA</span></h4>
<pre data-lang="bash"><code>$ lsof -i :5173
node    2210 you   20u  IPv4  TCP 127.0.0.1:5173 (LISTEN)
$ kill 2210</code></pre>
</div>

<div class="tabpanel">
<h4><span>1. Node.js install \u0D9A\u0DBB \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1</span></h4>
<pre data-lang="zsh"><code>$ brew install node
$ node --version
v22.11.0
$ cd ~/warehouse-package
$ npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>

<p>Homebrew \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA nodejs.org \u0DC0\u0DD9\u0DAD\u0DD2\u0DB1\u0DCA macOS package \u0D91\u0D9A install \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA <code>nvm</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</p>
<h4><span>2. \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA port \u0D91\u0D9A\u0D9A\u0DCA, \u0DC4\u0DDD \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DB4\u0DBB\u0DD2\u0D9C\u0DAB\u0D9A\u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC5\u0D9F\u0DCF\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2</span></h4>
<pre data-lang="zsh"><code>$ PORT=8080 HOST=0.0.0.0 npm start
# macOS asks "Allow incoming network connections?" the first time: choose Allow
# (System Settings > Network > Firewall > Options, if you need to change it later)</code></pre>
<h4><span>3. Login \u0DC0\u0DB1 \u0DC0\u0DD2\u0DA7 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA (launchd)</span></h4>
<pre data-lang="html" data-file="~/Library/LaunchAgents/com.example.warehouse-map.plist"><code>&lt;?xml version="1.0" encoding="UTF-8"?&gt;
&lt;plist version="1.0"&gt;
&lt;dict&gt;
  &lt;key&gt;Label&lt;/key&gt;&lt;string&gt;com.example.warehouse-map&lt;/string&gt;
  &lt;key&gt;WorkingDirectory&lt;/key&gt;&lt;string&gt;/Users/you/warehouse-package&lt;/string&gt;
  &lt;key&gt;ProgramArguments&lt;/key&gt;
  &lt;array&gt;&lt;string&gt;/opt/homebrew/bin/node&lt;/string&gt;&lt;string&gt;scripts/live-server.js&lt;/string&gt;&lt;/array&gt;
  &lt;key&gt;EnvironmentVariables&lt;/key&gt;&lt;dict&gt;&lt;key&gt;PORT&lt;/key&gt;&lt;string&gt;8080&lt;/string&gt;&lt;/dict&gt;
  &lt;key&gt;RunAtLoad&lt;/key&gt;&lt;true/&gt;
  &lt;key&gt;KeepAlive&lt;/key&gt;&lt;true/&gt;
&lt;/dict&gt;
&lt;/plist&gt;</code></pre>
<pre data-lang="zsh"><code>$ launchctl load ~/Library/LaunchAgents/com.example.warehouse-map.plist
$ launchctl list | grep warehouse</code></pre>
<h4><span>4. Port \u0D91\u0D9A \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA\u0DDA</span></h4>
<pre data-lang="zsh"><code>$ lsof -i :5173
$ kill &lt;PID&gt;</code></pre>
</div>
</div>
<h3><span>\u0D95\u0DB1\u0DD1\u0DB8 \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA\u0D9A: Docker \u0DC3\u0DC4 reverse proxy</span></h3>
<pre data-lang="docker" data-file="Dockerfile"><code># Dockerfile (put it in the package folder)
FROM node:22-alpine
WORKDIR /app
COPY . .
ENV PORT=8080 HOST=0.0.0.0
EXPOSE 8080
CMD ["node", "scripts/live-server.js"]</code></pre>
<pre data-lang="bash"><code>$ docker build -t warehouse-map .
$ docker run -d --name warehouse-map -p 8080:8080 warehouse-map</code></pre>

<p>nginx \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3 live stream \u0D91\u0D9A buffer \u0DB1\u0DDC\u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4\u0DBA, \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC1\u0DD3\u0DAD \u0DC0\u0DD6\u0DC0\u0DCF \u0DC3\u0DDA \u0DB4\u0DD9\u0DB1\u0DDA:</p>
<pre data-lang="nginx" data-file="/etc/nginx/conf.d/warehouse.conf"><code>server {
  listen 80;
  server_name warehouse.example.com;
  location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_buffering off;          # needed for /api/stream (Server-Sent Events)
    proxy_read_timeout 1h;
  }
}</code></pre>
`}},arch:{id:"arch",cat:"start",title:{en:"How it works (architecture)",si:"\u0D91\u0DBA \u0D9A\u0DCA\u200D\u0DBB\u0DD2\u0DBA\u0DCF \u0D9A\u0DBB\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA (architecture)"},html:{en:`

<p>The package has three parts. They talk over plain HTTP, so you can keep all three, or replace any of them.</p>

<svg class="dg" viewBox="0 0 900 340" role="img" aria-label="Architecture">
<rect class="bg" x="10" y="14" width="270" height="312" rx="6"/><text class="b" x="24" y="38" data-en="Your project (browser)" data-si="\u0D94\u0DB6\u0DDA project \u0D91\u0D9A (browser)"></text>
<rect class="bb" x="30" y="56" width="230" height="86" rx="5"/><text class="b mid" x="145" y="86" data-en="WarehouseMap library" data-si="WarehouseMap library \u0D91\u0D9A"></text><text class="sm mid" x="145" y="106">src/warehouse-map.js</text><text class="sm mid" x="145" y="124" data-en="draws the SVG map, tooltips, panels" data-si="SVG \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8, tooltips, panels \u0D87\u0DB3\u0DD2\u0DBA\u0DD2"></text>
<rect class="bx" x="30" y="176" width="230" height="64" rx="5"/><text class="b mid" x="145" y="204" data-en="Your page / app" data-si="\u0D94\u0DB6\u0DDA page / app \u0D91\u0D9A"></text><text class="sm mid" x="145" y="224" data-en="HTML, React, Vue, Angular ..." data-si="HTML, React, Vue, Angular ..."></text>
<path class="ar" d="M145 176V144"/><text class="sm" x="154" y="164">mount()</text>
<rect class="bx" x="30" y="262" width="230" height="46" rx="5"/><text class="sm mid" x="145" y="282" data-en="map.on('bayclick' ...) events" data-si="map.on('bayclick' ...) events"></text><text class="sm mid" x="145" y="298" data-en="map.setTheme / setShow ..." data-si="map.setTheme / setShow ..."></text>
<rect class="gg" x="370" y="14" width="250" height="312" rx="6"/><text class="b" x="384" y="38" data-en="Server  scripts/live-server.js" data-si="Server  scripts/live-server.js"></text>
<rect class="bx" x="390" y="56" width="210" height="56" rx="5"/><text class="b mid" x="495" y="80">REST API  /api/*</text><text class="sm mid" x="495" y="98" data-en="layout, fill, picks, fleet ..." data-si="layout, fill, picks, fleet ..."></text>
<rect class="bx" x="390" y="126" width="210" height="56" rx="5"/><text class="b mid" x="495" y="150">/api/stream (SSE)</text><text class="sm mid" x="495" y="168" data-en="snapshot every 1 second" data-si="\u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA snapshot \u0D91\u0D9A\u0D9A\u0DCA"></text>
<rect class="bx" x="390" y="196" width="210" height="56" rx="5"/><text class="b mid" x="495" y="220" data-en="Simulation tick (250 ms)" data-si="Simulation tick (250 ms)"></text><text class="sm mid" x="495" y="238" data-en="orders, traffic, drivers, packing" data-si="\u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA, traffic, \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DB1\u0DCA, packing"></text>
<rect class="bx" x="390" y="266" width="210" height="46" rx="5"/><text class="b mid" x="495" y="294" data-en="State in memory" data-si="\u0DB8\u0DAD\u0D9A\u0DBA\u0DDA state \u0D91\u0D9A"></text>
<rect class="bx" x="700" y="14" width="190" height="130" rx="6"/><text class="b" x="714" y="38">data/*.json</text><text class="sm" x="714" y="60">warehouses.json</text><text class="sm" x="714" y="78">locations.json</text><text class="sm" x="714" y="96">rules.json  fleet.json</text><text class="sm" x="714" y="114" data-en="read once at start" data-si="\u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0DBA\u0DDA\u0DAF\u0DD3 \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0D9A\u0DCA \u0D9A\u0DD2\u0DBA\u0DC0\u0DBA\u0DD2"></text>
<rect class="am" x="700" y="180" width="190" height="146" rx="6"/><text class="b" x="714" y="204" data-en="Your systems" data-si="\u0D94\u0DB6\u0DDA \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2"></text><text class="sm" x="714" y="226">WMS, ERP</text><text class="sm" x="714" y="244" data-en="robots, sensors, scanners" data-si="robots, sensors, scanners"></text><text class="sm" x="714" y="270">POST /api/live</text><text class="sm" x="714" y="286">POST /api/picks, /movements</text><text class="sm" x="714" y="302">POST /api/gates/events</text>
<path class="ar" d="M262 88H388"/><text class="sm mid" x="325" y="80">GET</text><text class="sm mid" x="325" y="106">layout, fill</text>
<path class="ar" d="M388 154H262"/><text class="sm mid" x="325" y="146">SSE</text><text class="sm mid" x="325" y="172">snapshot</text>
<path class="ar" d="M698 78H602"/><text class="sm mid" x="650" y="70" data-en="load" data-si="load"></text>
<path class="ar" d="M698 250H602"/><text class="sm mid" x="650" y="242" data-en="push" data-si="push"></text>
</svg>
<h3><span>How it is made</span></h3>
<ul><li><b>Library</b> (<code>src/warehouse-map.js</code>): one plain JavaScript file, no dependencies. It draws everything as SVG. Line widths do not change when you zoom (<code>non-scaling-stroke</code>) and markers keep a readable size in pixels. Light/dark uses CSS variables (the map itself is dark-filtered).</li><li><b>Server</b> (<code>scripts/live-server.js</code>): Node.js with no packages. It loads the JSON files, builds a graph of the roads and runs a <b>tick every 250 ms</b>: it creates orders, assigns them, moves forklifts, robots and employees along the roads (keeping a gap, one at a time in a junction), handles carts, packing and parking, and every second sends a <b>snapshot</b> to all connected maps.</li><li><b>Data</b> (<code>data/</code>): made by <code>scripts/generate-data.js</code> from one layout spec, or replaced by your own files.</li></ul>

`,si:`


<p>Package \u0D91\u0D9A\u0DDA \u0D9A\u0DDC\u0DA7\u0DC3\u0DCA \u0DAD\u0DD4\u0DB1\u0D9A\u0DD2. \u0D92\u0DC0\u0DCF \u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA HTTP \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0D9A\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2; \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF \u0DAD\u0DD4\u0DB1\u0DB8 \u0DAD\u0DB6\u0DCF\u0D9C\u0DAD \u0DC4\u0DD0\u0D9A, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA \u0D95\u0DB1\u0DD1\u0DB8 \u0D91\u0D9A\u0D9A\u0DCA \u0D94\u0DB6\u0DDA\u0DB8 \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DB4\u0DCA\u200D\u0DBB\u0DAD\u0DD2\u0DC3\u0DCA\u0DAE\u0DCF\u0DB4\u0DB1\u0DBA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A.</p>
<svg class="dg" viewBox="0 0 900 340" role="img" aria-label="Architecture">
<rect class="bg" x="10" y="14" width="270" height="312" rx="6"/><text class="b" x="24" y="38" data-en="Your project (browser)" data-si="\u0D94\u0DB6\u0DDA project \u0D91\u0D9A (browser)"></text>
<rect class="bb" x="30" y="56" width="230" height="86" rx="5"/><text class="b mid" x="145" y="86" data-en="WarehouseMap library" data-si="WarehouseMap library \u0D91\u0D9A"></text><text class="sm mid" x="145" y="106">src/warehouse-map.js</text><text class="sm mid" x="145" y="124" data-en="draws the SVG map, tooltips, panels" data-si="SVG \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8, tooltips, panels \u0D87\u0DB3\u0DD2\u0DBA\u0DD2"></text>
<rect class="bx" x="30" y="176" width="230" height="64" rx="5"/><text class="b mid" x="145" y="204" data-en="Your page / app" data-si="\u0D94\u0DB6\u0DDA page / app \u0D91\u0D9A"></text><text class="sm mid" x="145" y="224" data-en="HTML, React, Vue, Angular ..." data-si="HTML, React, Vue, Angular ..."></text>
<path class="ar" d="M145 176V144"/><text class="sm" x="154" y="164">mount()</text>
<rect class="bx" x="30" y="262" width="230" height="46" rx="5"/><text class="sm mid" x="145" y="282" data-en="map.on('bayclick' ...) events" data-si="map.on('bayclick' ...) events"></text><text class="sm mid" x="145" y="298" data-en="map.setTheme / setShow ..." data-si="map.setTheme / setShow ..."></text>
<rect class="gg" x="370" y="14" width="250" height="312" rx="6"/><text class="b" x="384" y="38" data-en="Server  scripts/live-server.js" data-si="Server  scripts/live-server.js"></text>
<rect class="bx" x="390" y="56" width="210" height="56" rx="5"/><text class="b mid" x="495" y="80">REST API  /api/*</text><text class="sm mid" x="495" y="98" data-en="layout, fill, picks, fleet ..." data-si="layout, fill, picks, fleet ..."></text>
<rect class="bx" x="390" y="126" width="210" height="56" rx="5"/><text class="b mid" x="495" y="150">/api/stream (SSE)</text><text class="sm mid" x="495" y="168" data-en="snapshot every 1 second" data-si="\u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA snapshot \u0D91\u0D9A\u0D9A\u0DCA"></text>
<rect class="bx" x="390" y="196" width="210" height="56" rx="5"/><text class="b mid" x="495" y="220" data-en="Simulation tick (250 ms)" data-si="Simulation tick (250 ms)"></text><text class="sm mid" x="495" y="238" data-en="orders, traffic, drivers, packing" data-si="\u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA, traffic, \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DB1\u0DCA, packing"></text>
<rect class="bx" x="390" y="266" width="210" height="46" rx="5"/><text class="b mid" x="495" y="294" data-en="State in memory" data-si="\u0DB8\u0DAD\u0D9A\u0DBA\u0DDA state \u0D91\u0D9A"></text>
<rect class="bx" x="700" y="14" width="190" height="130" rx="6"/><text class="b" x="714" y="38">data/*.json</text><text class="sm" x="714" y="60">warehouses.json</text><text class="sm" x="714" y="78">locations.json</text><text class="sm" x="714" y="96">rules.json  fleet.json</text><text class="sm" x="714" y="114" data-en="read once at start" data-si="\u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0DBA\u0DDA\u0DAF\u0DD3 \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0D9A\u0DCA \u0D9A\u0DD2\u0DBA\u0DC0\u0DBA\u0DD2"></text>
<rect class="am" x="700" y="180" width="190" height="146" rx="6"/><text class="b" x="714" y="204" data-en="Your systems" data-si="\u0D94\u0DB6\u0DDA \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2"></text><text class="sm" x="714" y="226">WMS, ERP</text><text class="sm" x="714" y="244" data-en="robots, sensors, scanners" data-si="robots, sensors, scanners"></text><text class="sm" x="714" y="270">POST /api/live</text><text class="sm" x="714" y="286">POST /api/picks, /movements</text><text class="sm" x="714" y="302">POST /api/gates/events</text>
<path class="ar" d="M262 88H388"/><text class="sm mid" x="325" y="80">GET</text><text class="sm mid" x="325" y="106">layout, fill</text>
<path class="ar" d="M388 154H262"/><text class="sm mid" x="325" y="146">SSE</text><text class="sm mid" x="325" y="172">snapshot</text>
<path class="ar" d="M698 78H602"/><text class="sm mid" x="650" y="70" data-en="load" data-si="load"></text>
<path class="ar" d="M698 250H602"/><text class="sm mid" x="650" y="242" data-en="push" data-si="push"></text>
</svg>
<h3><span>\u0D91\u0DBA \u0DC3\u0DCF\u0DAF\u0DCF \u0D87\u0DAD\u0DD2 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA</span></h3>

<ul><li><b>Library</b> (<code>src/warehouse-map.js</code>): dependencies \u0DB1\u0DD0\u0DAD\u0DD2 \u0D91\u0D9A \u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA JavaScript \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0D9A\u0DD2. \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD SVG \u0DBD\u0DD9\u0DC3 \u0D87\u0DB3\u0DD2\u0DBA\u0DD2. Zoom \u0D9A\u0DC5\u0DAD\u0DCA \u0DBB\u0DDA\u0D9B\u0DCF \u0D9D\u0DB1\u0D9A\u0DB8 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DB1\u0DDC\u0DC0\u0DDA (<code>non-scaling-stroke</code>), markers pixel \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0D9A\u0DD2\u0DBA\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2 \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A \u0DAD\u0DB6\u0DBA\u0DD2. Light/dark \u0DC3\u0DB3\u0DC4\u0DCF CSS variables \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2 (dark \u0DC4\u0DD2 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 color filter \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0D85\u0DB3\u0DD4\u0DBB\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2).</li><li><b>Server</b> (<code>scripts/live-server.js</code>): \u0DB4\u0DD0\u0D9A\u0DDA\u0DA2 \u0DB1\u0DD0\u0DAD\u0DD2 Node.js. JSON \u0D9C\u0DDC\u0DB1\u0DD4 load \u0D9A\u0DBB, \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA graph \u0D91\u0D9A\u0D9A\u0DCA \u0DC3\u0DCF\u0DAF\u0DCF <b>\u0DB8\u0DD2\u0DBD\u0DD2 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB 250\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA tick \u0D91\u0D9A\u0D9A\u0DCA</b> \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2: \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA \u0DC3\u0DCF\u0DAF\u0DBA\u0DD2, \u0DB4\u0DC0\u0DBB\u0DBA\u0DD2, forklifts, robots, \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DAF\u0DD2\u0D9C\u0DDA \u0D9C\u0DB8\u0DB1\u0DCA \u0D9A\u0DBB\u0DC0\u0DBA\u0DD2 (\u0DB4\u0DBB\u0DAD\u0DBB\u0DBA\u0D9A\u0DCA \u0DAD\u0DB6\u0DCF, junction \u0D91\u0D9A\u0D9A \u0D91\u0D9A\u0DC0\u0DBB\u0D9A\u0DA7 \u0D91\u0D9A\u0D9A\u0DCA), carts, packing, parking \u0DC4\u0DC3\u0DD4\u0DBB\u0DD4\u0DC0\u0DBA\u0DD2, \u0DC3\u0DC4 \u0DC3\u0DD1\u0DB8 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DB8 \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0 \u0DC0\u0DD6 \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA \u0DC0\u0DD9\u0DAD <b>snapshot</b> \u0D91\u0D9A\u0D9A\u0DCA \u0DBA\u0DC0\u0DBA\u0DD2.</li><li><b>Data</b> (<code>data/</code>): <code>scripts/generate-data.js</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0D91\u0D9A layout spec \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DC3\u0DCF\u0DAF\u0DBA\u0DD2, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA \u0D94\u0DB6\u0DDA\u0DB8 \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DB4\u0DCA\u200D\u0DBB\u0DAD\u0DD2\u0DC3\u0DCA\u0DAE\u0DCF\u0DB4\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2.</li></ul>
`}},structure:{id:"structure",cat:"start",title:{en:"Package contents",si:"Package \u0D91\u0D9A\u0DDA \u0D85\u0DB1\u0DCA\u0DAD\u0DBB\u0DCA\u0D9C\u0DAD\u0DBA"},html:{en:`

<table><tr><th><span>Path</span></th><th><span>What it is</span></th></tr>
<tr><td><code>src/warehouse-map.js</code></td><td><span>The map library (<code>WarehouseMap</code>). Use this in your page.</span></td></tr>
<tr><td><code>src/icons.js</code></td><td><span>Hugeicons (MIT) bundled as SVG markup. Licence: <code>src/ICONS-LICENSE.md</code>.</span></td></tr>
<tr><td><code>scripts/live-server.js</code></td><td><span>Node server: static files, REST API, SSE stream and the live simulation.</span></td></tr>
<tr><td><code>scripts/generate-data.js</code></td><td><span>Creates all data files from one layout spec.</span></td></tr>
<tr><td><code>scripts/validate.js</code>, <code>bundle.js</code>, <code>check-live.js</code>, <code>check-fleet.js</code></td><td><span>Validation, bundling and the live tests.</span></td></tr>
<tr><td><code>data/</code></td><td><span>All data as JSON (<a href="#/data/data">Data files</a>).</span></td></tr>
<tr><td><code>schema/</code></td><td><span>JSON Schemas for the warehouse and live data.</span></td></tr>
<tr><td><code>viewer/index.html</code>, <code>viewer/console.html</code></td><td><span>Map page and admin console.</span></td></tr>
<tr><td><code>dist/warehouse-data.json</code></td><td><span>One bundled JSON with everything (for use without the server).</span></td></tr>
<tr><td><code>requirements.json</code></td><td><span>The list of requirements and which file covers each.</span></td></tr>
<tr><td><code>docs/index.html</code></td><td><span>This page.</span></td></tr></table>
`,si:`

<table><tr><th><span>\u0DB8\u0DCF\u0DBB\u0DCA\u0D9C\u0DBA</span></th><th><span>\u0D91\u0DBA \u0DB8\u0DDC\u0D9A\u0D9A\u0DCA\u0DAF</span></th></tr>
<tr><td><code>src/warehouse-map.js</code></td><td><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 library \u0D91\u0D9A (<code>WarehouseMap</code>). \u0D94\u0DB6\u0DDA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DDA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1\u0DDA \u0DB8\u0DD9\u0DBA\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>src/icons.js</code></td><td><span>Hugeicons (MIT) SVG \u0DBD\u0DD9\u0DC3 \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB \u0D87\u0DAD. \u0DB6\u0DBD\u0DB4\u0DAD\u0DCA\u200D\u0DBB\u0DBA: <code>src/ICONS-LICENSE.md</code>.</span></td></tr>
<tr><td><code>scripts/live-server.js</code></td><td><span>Node server: static files, REST API, SSE stream \u0DC3\u0DC4 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA.</span></td></tr>
<tr><td><code>scripts/generate-data.js</code></td><td><span>\u0D91\u0D9A layout spec \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 data files \u0DC3\u0DCF\u0DAF\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>scripts/validate.js</code>, <code>bundle.js</code>, <code>check-live.js</code>, <code>check-fleet.js</code></td><td><span>\u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF\u0DC0, bundle \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 \u0DC3\u0DC4 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DAB.</span></td></tr>
<tr><td><code>data/</code></td><td><span>\u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DAF\u0DAD\u0DCA\u0DAD JSON \u0DBD\u0DD9\u0DC3 (<a href="#/data/data">Data files</a>).</span></td></tr>
<tr><td><code>schema/</code></td><td><span>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 \u0DC3\u0DC4 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DB3\u0DC4\u0DCF JSON Schemas.</span></td></tr>
<tr><td><code>viewer/index.html</code>, <code>viewer/console.html</code></td><td><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DC3\u0DC4 admin console.</span></td></tr>
<tr><td><code>dist/warehouse-data.json</code></td><td><span>\u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D91\u0D9A bundled JSON \u0D91\u0D9A\u0D9A\u0DCA (server \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0 \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA\u0DA7).</span></td></tr>
<tr><td><code>requirements.json</code></td><td><span>\u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA\u0DAD\u0DCF \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0 \u0DC3\u0DC4 \u0D92 \u0D91\u0D9A\u0DD2\u0DB1\u0DD9\u0D9A\u0DA7 \u0D85\u0DAF\u0DCF\u0DC5 \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0.</span></td></tr>
<tr><td><code>docs/index.html</code></td><td><span>\u0DB8\u0DD9\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0.</span></td></tr></table>
`}},other:{id:"other",cat:"integrate",title:{en:"Use it in another project",si:"\u0DC0\u0DD9\u0DB1\u0DAD\u0DCA project \u0D91\u0D9A\u0D9A \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA"},html:{en:`

<p>Pick the option that matches your project. All three use the same library file.</p>

<svg class="dg" viewBox="0 0 900 300" role="img" aria-label="Integration options">
<rect class="bg" x="10" y="14" width="280" height="272" rx="6"/><text class="b" x="24" y="38">A</text><text class="b" x="44" y="38" data-en="Use the package server" data-si="Package server \u0D91\u0D9A \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1"></text><text class="sm" x="24" y="56" data-en="easiest, good for a start" data-si="\u0DB4\u0DC4\u0DC3\u0DD4\u0DB8, \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0DBA\u0DA7 \u0DC4\u0DDC\u0DB3\u0DBA\u0DD2"></text>
<rect class="bb" x="34" y="72" width="232" height="46" rx="5"/><text class="mid" x="150" y="100" data-en="Your page + library" data-si="\u0D94\u0DB6\u0DDA page + library"></text>
<rect class="gg" x="34" y="148" width="232" height="46" rx="5"/><text class="mid" x="150" y="176">npm start  (live-server)</text>
<rect class="bx" x="34" y="224" width="232" height="46" rx="5"/><text class="mid" x="150" y="252" data-en="data/*.json + your POST requests" data-si="data/*.json + \u0D94\u0DB6\u0DDA POST requests"></text>
<path class="ar" d="M150 118V146"/><path class="ar" d="M150 194V222"/>
<rect class="bg" x="310" y="14" width="280" height="272" rx="6"/><text class="b" x="324" y="38">B</text><text class="b" x="344" y="38" data-en="Your own backend" data-si="\u0D94\u0DB6\u0DDA\u0DB8 backend \u0D91\u0D9A"></text><text class="sm" x="324" y="56" data-en="for production" data-si="production \u0DC3\u0DB3\u0DC4\u0DCF"></text>
<rect class="bb" x="334" y="72" width="232" height="46" rx="5"/><text class="mid" x="450" y="100" data-en="Your page + library" data-si="\u0D94\u0DB6\u0DDA page + library"></text>
<rect class="am" x="334" y="148" width="232" height="46" rx="5"/><text class="mid" x="450" y="170" data-en="Your server: 3 endpoints" data-si="\u0D94\u0DB6\u0DDA server: endpoints 3\u0D9A\u0DCA"></text><text class="sm mid" x="450" y="186">/api/layout  /api/fill  /api/stream</text>
<rect class="bx" x="334" y="224" width="232" height="46" rx="5"/><text class="mid" x="450" y="252" data-en="Your database / WMS" data-si="\u0D94\u0DB6\u0DDA database / WMS"></text>
<path class="ar" d="M450 118V146"/><path class="ar" d="M450 194V222"/>
<rect class="bg" x="610" y="14" width="280" height="272" rx="6"/><text class="b" x="624" y="38">C</text><text class="b" x="644" y="38" data-en="No server" data-si="Server \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0"></text><text class="sm" x="624" y="56" data-en="static page, demo, offline" data-si="static page, demo, offline"></text>
<rect class="bb" x="634" y="72" width="232" height="46" rx="5"/><text class="mid" x="750" y="100" data-en="Your page + library" data-si="\u0D94\u0DB6\u0DDA page + library"></text>
<rect class="bx" x="634" y="148" width="232" height="46" rx="5"/><text class="mid" x="750" y="170" data-en="data object in JavaScript" data-si="JavaScript \u0DC4\u0DD2 data object \u0D91\u0D9A"></text><text class="sm mid" x="750" y="186">{ warehouses, rackTypes, items }</text>
<rect class="am" x="634" y="224" width="232" height="46" rx="5"/><text class="mid" x="750" y="252">map.update()  map.setFill()</text>
<path class="ar" d="M750 118V146"/><path class="ar" d="M750 194V222"/>
</svg>

<h3><span>Option A - copy the package and use its server</span></h3>
<ol class="steps">
<li><span>Copy the folder <code>warehouse-package</code> into your project (for example <code>tools/warehouse-map</code>). You need Node.js 18+; nothing to install.</span></li>
<li><span>Start the server in a terminal:</span>
<pre data-lang="term"><code>> cd tools/warehouse-map
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre></li>
<li><span>Add the two scripts and a container to any page, and mount the map. CORS is open (<code>Access-Control-Allow-Origin: *</code>), so your page can be on another address.</span>
<pre data-lang="html" data-file="warehouse.html"><code>&lt;div id="map" style="height:100vh"&gt;&lt;/div&gt;
&lt;script src="http://127.0.0.1:5173/src/icons.js"&gt;&lt;/script&gt;
&lt;script src="http://127.0.0.1:5173/src/warehouse-map.js"&gt;&lt;/script&gt;
&lt;script&gt;
  WarehouseMap.mount(document.getElementById('map'), {
    baseUrl: 'http://127.0.0.1:5173',
    warehouse: 'W1',
    theme: 'auto'
  }).then(function (map) {
    map.on('bayclick', function (b) { console.log('clicked', b.code); });
  });
&lt;/script&gt;</code></pre></li>
<li><span>Replace the sample data with yours (section "What data to pass") and send your live data to <code>POST /api/live</code>.</span></li>
</ol>
<h4 style="margin:14px 0 4px"><span>React example</span></h4>
<pre data-lang="js" data-file="WarehouseView.jsx"><code>import { useEffect, useRef } from 'react';

// public/index.html loads icons.js and warehouse-map.js with &lt;script&gt; tags
export default function WarehouseView({ warehouse = 'W1', theme = 'auto' }) {
  const ref = useRef(null);
  useEffect(() =&gt; {
    let map = null, dead = false;
    window.WarehouseMap.mount(ref.current, {
      baseUrl: 'http://127.0.0.1:5173', warehouse, theme
    }).then(m =&gt; { if (dead) m.destroy(); else map = m; });
    return () =&gt; { dead = true; if (map) map.destroy(); };
  }, [warehouse, theme]);
  return &lt;div ref={ref} style={{ height: '100vh' }} /&gt;;
}</code></pre>

<h3><span>Option B - keep your own backend</span></h3>
<p>The map needs only three endpoints. Your server builds them from your database. The package server is not needed.</p>

<pre data-lang="js" data-file="server.js"><code>const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

// 1. static layout: warehouses, rack types, items (format: section "What data to pass")
app.get('/api/layout', (req, res) =&gt; res.json({ warehouses, rackTypes, items }));

// 2. stock colours per bay (re-fetched by the map when snapshot.fillVer changes)
app.get('/api/fill', (req, res) =&gt;
  res.json({ version: fillVersion, bays: buildFill(req.query.warehouse) }));

// 3. live stream: one snapshot per second (Server-Sent Events)
app.get('/api/stream', (req, res) =&gt; {
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  const timer = setInterval(() =&gt; {
    res.write('data: ' + JSON.stringify(buildSnapshot(req.query.warehouse)) + '\\n\\n');
  }, 1000);
  req.on('close', () =&gt; clearInterval(timer));
});

app.listen(3000);</code></pre>

<h3><span>Option C - no server (static page or demo)</span></h3>
<pre data-lang="js" data-file="demo.js"><code>const map = new WarehouseMap(document.getElementById('map'), {
  data: { warehouses: [myWarehouse], rackTypes, items },
  live: false,                       // no stream, we feed the data ourselves
  theme: 'light'
});
map.setFill(fillByBay);              // colours of the bays

setInterval(() =&gt; {                 // call this whenever your data changes
  map.update({
    warehouse: myWarehouse.code,
    vehicles: [{ id: 'FL-1', type: 'forklift', x: 20, y: 20, status: 'to-pick' }],
    workers: [], carts: [], gates: [], picks: [], alerts: [],
    traffic: { leftHand: 1 }, stats: { employees: 0 }
  });
}, 1000);</code></pre>
`,si:`


<p>\u0D94\u0DB6\u0DDA project \u0D91\u0D9A\u0DA7 \u0D9C\u0DD0\u0DBD\u0DB4\u0DD9\u0DB1 \u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA \u0DAD\u0DDD\u0DBB\u0DB1\u0DCA\u0DB1. \u0DAD\u0DD4\u0DB1\u0DB8 \u0D91\u0D9A\u0DB8 library \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0 \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2.</p>
<svg class="dg" viewBox="0 0 900 300" role="img" aria-label="Integration options">
<rect class="bg" x="10" y="14" width="280" height="272" rx="6"/><text class="b" x="24" y="38">A</text><text class="b" x="44" y="38" data-en="Use the package server" data-si="Package server \u0D91\u0D9A \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1"></text><text class="sm" x="24" y="56" data-en="easiest, good for a start" data-si="\u0DB4\u0DC4\u0DC3\u0DD4\u0DB8, \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0DBA\u0DA7 \u0DC4\u0DDC\u0DB3\u0DBA\u0DD2"></text>
<rect class="bb" x="34" y="72" width="232" height="46" rx="5"/><text class="mid" x="150" y="100" data-en="Your page + library" data-si="\u0D94\u0DB6\u0DDA page + library"></text>
<rect class="gg" x="34" y="148" width="232" height="46" rx="5"/><text class="mid" x="150" y="176">npm start  (live-server)</text>
<rect class="bx" x="34" y="224" width="232" height="46" rx="5"/><text class="mid" x="150" y="252" data-en="data/*.json + your POST requests" data-si="data/*.json + \u0D94\u0DB6\u0DDA POST requests"></text>
<path class="ar" d="M150 118V146"/><path class="ar" d="M150 194V222"/>
<rect class="bg" x="310" y="14" width="280" height="272" rx="6"/><text class="b" x="324" y="38">B</text><text class="b" x="344" y="38" data-en="Your own backend" data-si="\u0D94\u0DB6\u0DDA\u0DB8 backend \u0D91\u0D9A"></text><text class="sm" x="324" y="56" data-en="for production" data-si="production \u0DC3\u0DB3\u0DC4\u0DCF"></text>
<rect class="bb" x="334" y="72" width="232" height="46" rx="5"/><text class="mid" x="450" y="100" data-en="Your page + library" data-si="\u0D94\u0DB6\u0DDA page + library"></text>
<rect class="am" x="334" y="148" width="232" height="46" rx="5"/><text class="mid" x="450" y="170" data-en="Your server: 3 endpoints" data-si="\u0D94\u0DB6\u0DDA server: endpoints 3\u0D9A\u0DCA"></text><text class="sm mid" x="450" y="186">/api/layout  /api/fill  /api/stream</text>
<rect class="bx" x="334" y="224" width="232" height="46" rx="5"/><text class="mid" x="450" y="252" data-en="Your database / WMS" data-si="\u0D94\u0DB6\u0DDA database / WMS"></text>
<path class="ar" d="M450 118V146"/><path class="ar" d="M450 194V222"/>
<rect class="bg" x="610" y="14" width="280" height="272" rx="6"/><text class="b" x="624" y="38">C</text><text class="b" x="644" y="38" data-en="No server" data-si="Server \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0"></text><text class="sm" x="624" y="56" data-en="static page, demo, offline" data-si="static page, demo, offline"></text>
<rect class="bb" x="634" y="72" width="232" height="46" rx="5"/><text class="mid" x="750" y="100" data-en="Your page + library" data-si="\u0D94\u0DB6\u0DDA page + library"></text>
<rect class="bx" x="634" y="148" width="232" height="46" rx="5"/><text class="mid" x="750" y="170" data-en="data object in JavaScript" data-si="JavaScript \u0DC4\u0DD2 data object \u0D91\u0D9A"></text><text class="sm mid" x="750" y="186">{ warehouses, rackTypes, items }</text>
<rect class="am" x="634" y="224" width="232" height="46" rx="5"/><text class="mid" x="750" y="252">map.update()  map.setFill()</text>
<path class="ar" d="M750 118V146"/><path class="ar" d="M750 194V222"/>
</svg>

<h3><span>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA A - package \u0D91\u0D9A copy \u0D9A\u0DBB \u0D91\u0DC4\u0DD2 server \u0D91\u0D9A \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA</span></h3>
<ol class="steps">
<li><span><code>warehouse-package</code> folder \u0D91\u0D9A \u0D94\u0DB6\u0DDA project \u0D91\u0D9A\u0DA7 (\u0D8B\u0DAF\u0DCF: <code>tools/warehouse-map</code>) copy \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. Node.js 18+ \u0D95\u0DB1; install \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD.</span></li>
<li><span>Terminal \u0D91\u0D9A\u0D9A server \u0D91\u0D9A \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DCA\u0DB1:</span>
<pre data-lang="term"><code>> cd tools/warehouse-map
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre></li>
<li><span>\u0D95\u0DB1\u0DD1\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0D9A\u0DA7 scripts \u0DAF\u0DD9\u0D9A \u0DC3\u0DC4 container \u0D91\u0D9A\u0D9A\u0DCA \u0D91\u0D9A\u0DCA \u0D9A\u0DBB \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 mount \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. CORS \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD\u0DBA\u0DD2 (<code>Access-Control-Allow-Origin: *</code>), \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF \u0D94\u0DB6\u0DDA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA\u0D9A \u0DAD\u0DD2\u0DB6\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A.</span>
<pre data-lang="html" data-file="warehouse.html"><code>&lt;div id="map" style="height:100vh"&gt;&lt;/div&gt;
&lt;script src="http://127.0.0.1:5173/src/icons.js"&gt;&lt;/script&gt;
&lt;script src="http://127.0.0.1:5173/src/warehouse-map.js"&gt;&lt;/script&gt;
&lt;script&gt;
  WarehouseMap.mount(document.getElementById('map'), {
    baseUrl: 'http://127.0.0.1:5173',
    warehouse: 'W1',
    theme: 'auto'
  }).then(function (map) {
    map.on('bayclick', function (b) { console.log('clicked', b.code); });
  });
&lt;/script&gt;</code></pre></li>
<li><span>\u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB \u0DAF\u0DAD\u0DCA\u0DAD \u0D94\u0DB6\u0DDA \u0DAF\u0DAD\u0DCA\u0DAD\u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DB4\u0DCA\u200D\u0DBB\u0DAD\u0DD2\u0DC3\u0DCA\u0DAE\u0DCF\u0DB4\u0DB1\u0DBA \u0D9A\u0DBB ("What data to pass" \u0D9A\u0DDC\u0DA7\u0DC3) \u0D94\u0DB6\u0DDA \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD <code>POST /api/live</code> \u0DC0\u0DD9\u0DAD \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1.</span></li>
</ol>
<h4 style="margin:14px 0 4px"><span>React \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA</span></h4>
<pre data-lang="js" data-file="WarehouseView.jsx"><code>import { useEffect, useRef } from 'react';

// public/index.html loads icons.js and warehouse-map.js with &lt;script&gt; tags
export default function WarehouseView({ warehouse = 'W1', theme = 'auto' }) {
  const ref = useRef(null);
  useEffect(() =&gt; {
    let map = null, dead = false;
    window.WarehouseMap.mount(ref.current, {
      baseUrl: 'http://127.0.0.1:5173', warehouse, theme
    }).then(m =&gt; { if (dead) m.destroy(); else map = m; });
    return () =&gt; { dead = true; if (map) map.destroy(); };
  }, [warehouse, theme]);
  return &lt;div ref={ref} style={{ height: '100vh' }} /&gt;;
}</code></pre>

<h3><span>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B - \u0D94\u0DB6\u0DDA\u0DB8 backend \u0D91\u0D9A \u0DAD\u0DB6\u0DCF\u0D9C\u0DB1\u0DCA\u0DB1</span></h3>

<p>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DA7 endpoints \u0DAD\u0DD4\u0DB1\u0D9A\u0DCA \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0D95\u0DB1. \u0D92\u0DC0\u0DCF \u0D94\u0DB6\u0DDA server \u0D91\u0D9A \u0D94\u0DB6\u0DDA database \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DC3\u0DCF\u0DAF\u0DBA\u0DD2. Package server \u0D91\u0D9A \u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA \u0DB1\u0DD0\u0DAD.</p>
<pre data-lang="js" data-file="server.js"><code>const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());

// 1. static layout: warehouses, rack types, items (format: section "What data to pass")
app.get('/api/layout', (req, res) =&gt; res.json({ warehouses, rackTypes, items }));

// 2. stock colours per bay (re-fetched by the map when snapshot.fillVer changes)
app.get('/api/fill', (req, res) =&gt;
  res.json({ version: fillVersion, bays: buildFill(req.query.warehouse) }));

// 3. live stream: one snapshot per second (Server-Sent Events)
app.get('/api/stream', (req, res) =&gt; {
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  const timer = setInterval(() =&gt; {
    res.write('data: ' + JSON.stringify(buildSnapshot(req.query.warehouse)) + '\\n\\n');
  }, 1000);
  req.on('close', () =&gt; clearInterval(timer));
});

app.listen(3000);</code></pre>

<h3><span>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA C - server \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0 (static page \u0DC4\u0DDD demo)</span></h3>
<pre data-lang="js" data-file="demo.js"><code>const map = new WarehouseMap(document.getElementById('map'), {
  data: { warehouses: [myWarehouse], rackTypes, items },
  live: false,                       // no stream, we feed the data ourselves
  theme: 'light'
});
map.setFill(fillByBay);              // colours of the bays

setInterval(() =&gt; {                 // call this whenever your data changes
  map.update({
    warehouse: myWarehouse.code,
    vehicles: [{ id: 'FL-1', type: 'forklift', x: 20, y: 20, status: 'to-pick' }],
    workers: [], carts: [], gates: [], picks: [], alerts: [],
    traffic: { leftHand: 1 }, stats: { employees: 0 }
  });
}, 1000);</code></pre>
`}},stacks:{id:"stacks",cat:"integrate",title:{en:"Use it from your stack: React, C#, Laravel, Python, Flutter",si:"\u0D94\u0DB6\u0DDA stack \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA: React, C#, Laravel, Python, Flutter"},html:{en:`

<p>The map is a browser library, so every stack does the same two jobs. <b>Job 1 - show the map</b>: put the two script files where your pages can load them and call <code>WarehouseMap.mount()</code>. <b>Job 2 - give it data</b>: either <b>push</b> your live data to the package server (<code>POST /api/live</code>), or build the three endpoints in your own backend (Option B). Pick your stack below. All examples are starting points: change the URLs, names and data to yours.</p>

<div class="scroll"><table><tr><th>Stack</th><th><span>Show the map (job 1)</span></th><th><span>Give it data (job 2)</span></th></tr>
<tr><td>React</td><td><span>component + <code>useEffect</code></span></td><td><span>your API / package server</span></td></tr>
<tr><td>ASP.NET Core / Razor Pages</td><td><span><code>.cshtml</code> page + <code>wwwroot</code></span></td><td><span><code>HttpClient</code> push, or Minimal API endpoints</span></td></tr>
<tr><td>Blazor</td><td><span><code>.razor</code> component + JS interop</span></td><td><span>same as ASP.NET Core</span></td></tr>
<tr><td>Laravel</td><td><span>Blade view + <code>public/</code></span></td><td><span><code>Http::post</code> push, or API routes (SSE)</span></td></tr>
<tr><td>Python</td><td><span>Flask / Jinja template</span></td><td><span><code>requests</code> push, or FastAPI endpoints (SSE)</span></td></tr>
<tr><td>Flutter</td><td><span><code>webview_flutter</code></span></td><td><span><code>http</code> package push</span></td></tr></table></div>

<div class="note"><span>More stacks have their own pages: <a href="#/integrate/plainjs">plain HTML and JavaScript</a>, <a href="#/integrate/nodejs">Node.js without packages</a> and <a href="#/integrate/php">PHP without a framework</a>.</span></div>
<div class="tabs">
<div class="tablist"><button type="button">React</button><button type="button">ASP.NET Core / Razor</button><button type="button">Blazor</button><button type="button">Laravel</button><button type="button">Python</button><button type="button">Flutter</button></div>

<div class="tabpanel">
<h3><span>React (Vite, Next.js, Create React App)</span></h3>
<ol class="steps">
<li><span><b>Easiest:</b> install the package and use the ready component, see <a href="#/integrate/npm">Install as an npm package</a>. Or copy <code>src/icons.js</code> and <code>src/warehouse-map.js</code> to <code>public/warehouse/</code> and load them once in <code>index.html</code> (Next.js: <code>next/script</code> in the layout).</span>
<pre data-lang="html" data-file="public/index.html"><code>&lt;script src="%PUBLIC_URL%/warehouse/icons.js"&gt;&lt;/script&gt;
&lt;script src="%PUBLIC_URL%/warehouse/warehouse-map.js"&gt;&lt;/script&gt;</code></pre></li>
<li><span>The component. It mounts once, follows the <code>theme</code> prop, and tells React when a bay is clicked.</span>
<pre data-lang="js" data-file="src/WarehouseView.tsx"><code>import { useEffect, useRef } from 'react';

declare const WarehouseMap: any;   // loaded by the script tags

type Props = { warehouse?: string; theme?: 'light' | 'dark' | 'auto'; onBay?: (code: string) =&gt; void };

export default function WarehouseView({ warehouse = 'W1', theme = 'auto', onBay }: Props) {
  const host = useRef&lt;HTMLDivElement&gt;(null);
  const map = useRef&lt;any&gt;(null);

  useEffect(() =&gt; {                          // mount once per warehouse
    let dead = false;
    WarehouseMap.mount(host.current, {
      baseUrl: import.meta.env.VITE_WAREHOUSE_API ?? 'http://127.0.0.1:5173',
      warehouse, theme
    }).then((m: any) =&gt; {
      if (dead) { m.destroy(); return; }
      map.current = m;
      m.on('bayclick', (b: { code: string }) =&gt; onBay?.(b.code));
    });
    return () =&gt; { dead = true; map.current?.destroy(); map.current = null; };
  }, [warehouse]);

  useEffect(() =&gt; { map.current?.setTheme(theme); }, [theme]);   // change theme without remounting

  return &lt;div ref={host} style={{ height: '100vh' }} /&gt;;
}</code></pre></li>
<li><span>Put your API address in <code>.env</code> and start both the package server and your app:</span>
<pre data-lang="term"><code>> echo VITE_WAREHOUSE_API=http://127.0.0.1:5173 > .env
> npm run dev</code></pre></li>
</ol>
<p>Live data: the map already streams from the server in <code>baseUrl</code>. Your backend (any language, see the other tabs) pushes data to <code>POST /api/live</code>. React does not need to send anything.</p>

</div>

<div class="tabpanel">
<h3><span>ASP.NET Core (Razor Pages and MVC)</span></h3>
<div class="tip"><span><b>Tested:</b> the pusher service and the three Minimal API endpoints are in <code>examples/csharp-minimal-api</code>; it builds without warnings and was run against the real map (see <a href="#/integrate/examples">Runnable examples</a>).</span></div>
<ol class="steps">
<li><span>Copy the two script files to <code>wwwroot/lib/warehouse/</code> and put the package server address in <code>appsettings.json</code>.</span>
<pre data-lang="json" data-file="appsettings.json"><code>{
  "Warehouse": { "Api": "http://127.0.0.1:5173", "Code": "W1" }
}</code></pre></li>
<li><span>A Razor Page that shows the map:</span>
<pre data-lang="razor" data-file="Pages/Warehouse.cshtml"><code>@page
@inject IConfiguration Config
@{ ViewData["Title"] = "Warehouse"; }

&lt;div id="map" style="height:80vh"&gt;&lt;/div&gt;

@section Scripts {
  &lt;script src="~/lib/warehouse/icons.js"&gt;&lt;/script&gt;
  &lt;script src="~/lib/warehouse/warehouse-map.js"&gt;&lt;/script&gt;
  &lt;script&gt;
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: '@Config["Warehouse:Api"]',
      warehouse: '@Config["Warehouse:Code"]',
      theme: 'auto'
    });
  &lt;/script&gt;
}</code></pre></li>
<li><span>Push live data from C#: a hosted service that posts once a second.</span>
<pre data-lang="cs" data-file="WarehousePusher.cs"><code>using System.Net.Http.Json;

public class WarehousePusher(IHttpClientFactory http, IConfiguration cfg, ILogger&lt;WarehousePusher&gt; log) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        var client = http.CreateClient("warehouse");
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(1));
        while (await timer.WaitForNextTickAsync(ct))
        {
            try
            {
                var vehicles = await ReadVehiclesFromYourSystemAsync();      // your code: id, x, y in metres
                var res = await client.PostAsJsonAsync("/api/live",
                    new { warehouse = cfg["Warehouse:Code"], vehicles }, ct);
                res.EnsureSuccessStatusCode();
            }
            catch (Exception e) { log.LogWarning(e, "push failed"); }
        }
    }

    static Task&lt;object[]&gt; ReadVehiclesFromYourSystemAsync() =&gt; Task.FromResult(new object[]
    {
        new { id = "FL-77", type = "forklift", x = 40.2, y = 18.5, status = "to-pick", label = 12 }
    });
}</code></pre>
<pre data-lang="cs" data-file="Program.cs"><code>builder.Services.AddHttpClient("warehouse", c =&gt;
    c.BaseAddress = new Uri(builder.Configuration["Warehouse:Api"]!));
builder.Services.AddHostedService&lt;WarehousePusher&gt;();</code></pre></li>
<li><span>Option B - your own backend: the three endpoints as Minimal APIs (the stream is Server-Sent Events). Use <code>JsonSerializerDefaults.Web</code> so property names are camelCase.</span>
<pre data-lang="cs" data-file="Program.cs"><code>using System.Text.Json;

builder.Services.AddCors(o =&gt; o.AddDefaultPolicy(p =&gt; p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));
var app = builder.Build();
app.UseCors();
var web = new JsonSerializerOptions(JsonSerializerDefaults.Web);

app.MapGet("/api/layout", () =&gt; Results.Json(new { warehouses = Layout.All, rackTypes = Layout.RackTypes, items = Layout.Items }, web));

app.MapGet("/api/fill", (string warehouse) =&gt;
    Results.Json(new { version = Stock.Version, bays = Stock.BuildFill(warehouse) }, web));

app.MapGet("/api/stream", async (HttpContext ctx, string warehouse, CancellationToken ct) =&gt;
{
    ctx.Response.Headers.ContentType = "text/event-stream";
    ctx.Response.Headers.CacheControl = "no-cache";
    while (!ct.IsCancellationRequested)
    {
        var json = JsonSerializer.Serialize(Live.BuildSnapshot(warehouse), web);   // see "What data to pass (2)"
        await ctx.Response.WriteAsync($"data: {json}\\n\\n", ct);
        await ctx.Response.Body.FlushAsync(ct);
        await Task.Delay(1000, ct);
    }
});

app.Run();</code></pre></li>
</ol>
</div>

<div class="tabpanel">
<h3><span>Blazor (Server and WebAssembly)</span></h3>
<p>Blazor cannot call the library directly, so you use <b>JS interop</b>: a tiny JavaScript file with three functions, and a <code>.razor</code> component that calls them.</p>

<ol class="steps">
<li><span>Copy the two library files and add this interop file to <code>wwwroot</code>:</span>
<pre data-lang="js" data-file="wwwroot/warehouse.js"><code>window.warehouseInterop = {
  mount: async (el, options, dotnetRef) =&gt; {
    const map = await WarehouseMap.mount(el, options);
    map.on('bayclick', b =&gt; dotnetRef.invokeMethodAsync('OnBayClick', b.code));
    el.__map = map;
  },
  setTheme: (el, theme) =&gt; el.__map &amp;&amp; el.__map.setTheme(theme),
  destroy: el =&gt; { if (el.__map) { el.__map.destroy(); el.__map = null; } }
};</code></pre></li>
<li><span>Load the three scripts: <code>wwwroot/index.html</code> (WebAssembly) or <code>Components/App.razor</code> / <code>Pages/_Host.cshtml</code> (Server).</span>
<pre data-lang="html" data-file="wwwroot/index.html"><code>&lt;script src="warehouse/icons.js"&gt;&lt;/script&gt;
&lt;script src="warehouse/warehouse-map.js"&gt;&lt;/script&gt;
&lt;script src="warehouse.js"&gt;&lt;/script&gt;</code></pre></li>
<li><span>The component:</span>
<pre data-lang="razor" data-file="Components/Warehouse.razor"><code>@implements IAsyncDisposable
@inject IJSRuntime JS

&lt;div @ref="host" style="height:80vh"&gt;&lt;/div&gt;
&lt;p&gt;Last clicked bay: @clicked&lt;/p&gt;

@code {
    [Parameter] public string BaseUrl { get; set; } = "http://127.0.0.1:5173";
    [Parameter] public string Code { get; set; } = "W1";          // (a parameter cannot be named like the component)
    [Parameter] public string Theme { get; set; } = "auto";

    ElementReference host;
    DotNetObjectReference&lt;Warehouse&gt;? self;
    string? clicked;
    bool mounted;                          // JS interop works only after the first render (not while pre-rendering)

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender) return;
        self = DotNetObjectReference.Create(this);
        await JS.InvokeVoidAsync("warehouseInterop.mount", host,
            new { baseUrl = BaseUrl, warehouse = Code, theme = Theme }, self);
        mounted = true;
    }

    protected override async Task OnParametersSetAsync()
    {
        if (mounted) await JS.InvokeVoidAsync("warehouseInterop.setTheme", host, Theme);
    }

    [JSInvokable]
    public void OnBayClick(string code) { clicked = code; StateHasChanged(); }

    public async ValueTask DisposeAsync()
    {
        if (mounted) await JS.InvokeVoidAsync("warehouseInterop.destroy", host);
        self?.Dispose();
    }
}</code></pre></li>
</ol>
<p>Data for Blazor: push from your .NET backend with the <code>WarehousePusher</code> of the ASP.NET Core tab. A Blazor WebAssembly app runs in the browser, so the package server must allow it (CORS is already open).</p>

</div>

<div class="tabpanel">
<h3><span>Laravel (PHP)</span></h3>
<ol class="steps">
<li><span>Copy the two script files to <code>public/warehouse/</code>. Put the server address in <code>.env</code> and <code>config/services.php</code>.</span>
<pre data-lang="ini" data-file=".env"><code>WAREHOUSE_API=http://127.0.0.1:5173
WAREHOUSE_CODE=W1</code></pre>
<pre data-lang="php" data-file="config/services.php"><code>'warehouse' =&gt; [
    'url'  =&gt; env('WAREHOUSE_API', 'http://127.0.0.1:5173'),
    'code' =&gt; env('WAREHOUSE_CODE', 'W1'),
],</code></pre></li>
<li><span>Route and Blade view:</span>
<pre data-lang="php" data-file="routes/web.php"><code>use Illuminate\\Support\\Facades\\Route;

Route::view('/warehouse', 'warehouse');</code></pre>
<pre data-lang="html" data-file="resources/views/warehouse.blade.php"><code>&lt;!doctype html&gt;
&lt;html&gt;
&lt;head&gt;&lt;meta charset="utf-8"&gt;&lt;title&gt;Warehouse&lt;/title&gt;&lt;style&gt;html,body,#map{height:100%;margin:0}&lt;/style&gt;&lt;/head&gt;
&lt;body&gt;
  &lt;div id="map"&gt;&lt;/div&gt;
  &lt;script src="{{ asset('warehouse/icons.js') }}"&gt;&lt;/script&gt;
  &lt;script src="{{ asset('warehouse/warehouse-map.js') }}"&gt;&lt;/script&gt;
  &lt;script&gt;
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: "{{ config('services.warehouse.url') }}",
      warehouse: "{{ config('services.warehouse.code') }}",
      theme: 'auto'
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre></li>
<li><span>Push live data from Laravel with the HTTP client. Run it as a long process (Supervisor or systemd), because it loops every second.</span>
<pre data-lang="php" data-file="app/Console/Commands/WarehousePush.php"><code>&lt;?php
namespace App\\Console\\Commands;

use Illuminate\\Console\\Command;
use Illuminate\\Support\\Facades\\Http;

class WarehousePush extends Command
{
    protected $signature = 'warehouse:push';
    protected $description = 'Send live positions to the warehouse map';

    public function handle(): int
    {
        $url = config('services.warehouse.url') . '/api/live';
        while (true) {
            $vehicles = $this-&gt;readFromYourSystem();   // [['id' =&gt; 'FL-77', 'x' =&gt; 40.2, 'y' =&gt; 18.5, 'type' =&gt; 'forklift'], ...]
            $res = Http::timeout(3)-&gt;post($url, [
                'warehouse' =&gt; config('services.warehouse.code'),
                'vehicles'  =&gt; $vehicles,
            ]);
            if ($res-&gt;failed()) { $this-&gt;warn('push failed: ' . $res-&gt;status()); }
            sleep(1);
        }
    }

    private function readFromYourSystem(): array
    {
        return [['id' =&gt; 'FL-77', 'type' =&gt; 'forklift', 'x' =&gt; 40.2, 'y' =&gt; 18.5, 'status' =&gt; 'to-pick']];
    }
}</code></pre>
<pre data-lang="bash"><code>$ php artisan warehouse:push</code></pre></li>
<li><span>Option B - your own endpoints in <code>routes/api.php</code> (the stream is Server-Sent Events; add CORS for <code>api/*</code> in <code>config/cors.php</code>). The map will call <code>/api/layout</code>, <code>/api/fill</code> and <code>/api/stream</code> on your site.</span>
<pre data-lang="php" data-file="routes/api.php"><code>&lt;?php
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Route;

Route::get('/layout', fn () =&gt; response()-&gt;json([
    'warehouses' =&gt; WarehouseData::warehouses(),
    'rackTypes'  =&gt; WarehouseData::rackTypes(),
    'items'      =&gt; WarehouseData::items(),
]));

Route::get('/fill', fn (Request $r) =&gt; response()-&gt;json([
    'version' =&gt; WarehouseData::fillVersion(),
    'bays'    =&gt; WarehouseData::fill($r-&gt;query('warehouse')),
]));

Route::get('/stream', function (Request $r) {
    return response()-&gt;stream(function () use ($r) {
        while (! connection_aborted()) {
            echo 'data: ' . json_encode(WarehouseData::snapshot($r-&gt;query('warehouse'))) . "\\n\\n";
            @ob_flush(); flush();
            sleep(1);
        }
    }, 200, [
        'Content-Type'      =&gt; 'text/event-stream',
        'Cache-Control'     =&gt; 'no-cache',
        'X-Accel-Buffering' =&gt; 'no',
    ]);
});</code></pre></li>
</ol>
</div>

<div class="tabpanel">
<h3><span>Python (Flask, FastAPI, scripts)</span></h3>
<div class="tip"><span><b>Tested:</b> a complete, runnable version of Option B and of the push script is in <code>examples/python-fastapi</code> (see <a href="#/integrate/examples">Runnable examples</a>).</span></div>
<ol class="steps">
<li><span>Show the map from a Flask page (copy the two files to <code>static/warehouse/</code>):</span>
<pre data-lang="py" data-file="app.py"><code>from flask import Flask, render_template

app = Flask(__name__)
WAREHOUSE_API = "http://127.0.0.1:5173"

@app.get("/warehouse")
def warehouse():
    return render_template("warehouse.html", api=WAREHOUSE_API, code="W1")</code></pre>
<pre data-lang="html" data-file="templates/warehouse.html"><code>&lt;div id="map" style="height:100vh"&gt;&lt;/div&gt;
&lt;script src="{{ url_for('static', filename='warehouse/icons.js') }}"&gt;&lt;/script&gt;
&lt;script src="{{ url_for('static', filename='warehouse/warehouse-map.js') }}"&gt;&lt;/script&gt;
&lt;script&gt;
  WarehouseMap.mount(document.getElementById('map'), {
    baseUrl: "{{ api }}", warehouse: "{{ code }}", theme: "auto"
  });
&lt;/script&gt;</code></pre></li>
<li><span>Push live data with <code>requests</code> (a script, a service, a Raspberry Pi next to the scanners ...):</span>
<pre data-lang="py" data-file="push_live.py"><code>import time
import requests

API = "http://127.0.0.1:5173"

def read_positions():
    # your code: ask the PLC / RTLS / database; x and y are metres from the top-left corner
    return [{"id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "status": "to-pick", "label": 12}]

while True:
    try:
        r = requests.post(f"{API}/api/live",
                          json={"warehouse": "W1", "vehicles": read_positions()}, timeout=3)
        r.raise_for_status()
    except requests.RequestException as e:
        print("push failed:", e)
    time.sleep(1)</code></pre>
<pre data-lang="py" data-file="other_calls.py"><code># other things you can send
requests.post(f"{API}/api/picks", json={"warehouse": "W1", "sku": "ITM-004", "qty": 15})
requests.post(f"{API}/api/movements", json={"code": "W1-R01-BY001-S1-BN1", "type": "return", "qty": 3})
requests.post(f"{API}/api/gates/events", json={"gate": "W1-OUT-2", "status": "closed", "reason": "Dock leveller under repair"})
print(requests.get(f"{API}/api/live", params={"warehouse": "W1"}).json()["stats"])</code></pre></li>
<li><span>Option B - your own backend with FastAPI (three endpoints, stream as Server-Sent Events):</span>
<pre data-lang="term"><code>> pip install fastapi uvicorn
> uvicorn main:app --port 3000</code></pre>
<pre data-lang="py" data-file="main.py"><code>import asyncio, json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.get("/api/layout")
def layout():
    return {"warehouses": load_warehouses(), "rackTypes": load_rack_types(), "items": load_items()}

@app.get("/api/fill")
def fill(warehouse: str):
    return {"version": stock_version(), "bays": build_fill(warehouse)}

@app.get("/api/stream")
async def stream(warehouse: str):
    async def events():
        while True:
            yield f"data: {json.dumps(build_snapshot(warehouse))}\\n\\n"
            await asyncio.sleep(1)
    return StreamingResponse(events(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})</code></pre></li>
</ol>
</div>

<div class="tabpanel">
<h3><span>Flutter (Android, iOS, web, desktop)</span></h3>
<p>In Flutter you show the map inside a <b>WebView</b> that opens the package's map page, and you send data with the <code>http</code> package. The page <code>/</code> of the package server is the map only, and it exposes <code>window.map</code>, so Flutter can control it with JavaScript.</p>

<ol class="steps">
<li><span>Add the packages:</span>
<pre data-lang="term"><code>> flutter pub add webview_flutter http</code></pre></li>
<li><span>The page. <code>10.0.2.2</code> is how the Android emulator reaches your computer (use <code>127.0.0.1</code> on iOS simulator and desktop, or your PC's LAN address on a real phone).</span>
<pre data-lang="dart" data-file="lib/warehouse_page.dart"><code>import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

const mapUrl = 'http://10.0.2.2:5173/?theme=auto&amp;hide=legend';

class WarehousePage extends StatefulWidget {
  const WarehousePage({super.key});
  @override
  State&lt;WarehousePage&gt; createState() =&gt; _WarehousePageState();
}

class _WarehousePageState extends State&lt;WarehousePage&gt; {
  late final WebViewController controller;
  String clicked = '-';

  @override
  void initState() {
    super.initState();
    controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..addJavaScriptChannel('Flutter', onMessageReceived: (m) =&gt; setState(() =&gt; clicked = m.message))
      ..setNavigationDelegate(NavigationDelegate(
        onPageFinished: (_) =&gt; controller.runJavaScript(
            "const t = setInterval(() =&gt; { if (window.map) { clearInterval(t); "
            "map.on('bayclick', b =&gt; Flutter.postMessage(b.code)); } }, 300);"),
      ))
      ..loadRequest(Uri.parse(mapUrl));
  }

  Future&lt;void&gt; setTheme(String theme) =&gt; controller.runJavaScript("window.map &amp;&amp; map.setTheme('$theme')");

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Warehouse - bay: $clicked'), actions: [
        IconButton(icon: const Icon(Icons.dark_mode), onPressed: () =&gt; setTheme('dark')),
        IconButton(icon: const Icon(Icons.light_mode), onPressed: () =&gt; setTheme('light')),
      ]),
      body: WebViewWidget(controller: controller),
    );
  }
}</code></pre></li>
<li><span>Send data from the app (for example a scanner or tablet sending its own position):</span>
<pre data-lang="dart" data-file="lib/push.dart"><code>import 'dart:convert';
import 'package:http/http.dart' as http;

Future&lt;void&gt; pushPosition(double x, double y) async {
  final res = await http.post(
    Uri.parse('http://10.0.2.2:5173/api/live'),
    headers: {'Content-Type': 'application/json'},
    body: jsonEncode({
      'warehouse': 'W1',
      'workers': [{'id': 'TAB-1', 'x': x, 'y': y, 'name': 'Tablet 1', 'status': 'to-pick'}],
    }),
  );
  if (res.statusCode != 200) throw Exception('push failed: \${res.statusCode}');
}</code></pre></li>
<li><span>Development over plain <code>http://</code> needs permission. Android: add <code>android:usesCleartextTraffic="true"</code> to the <code>&lt;application&gt;</code> tag in <code>AndroidManifest.xml</code> (and the <code>INTERNET</code> permission). iOS: add an App Transport Security exception in <code>Info.plist</code>. In production use <b>https</b>. Start the package server with <code>HOST=0.0.0.0</code> for a real phone.</span></li>
</ol>
<div class="note"><span><b>Flutter web and desktop:</b> Flutter web can show the map in an <code>iframe</code> (<code>HtmlElementView</code>) or simply link to the map page. <code>webview_flutter</code> targets Android, iOS and macOS; on Windows and Linux use a desktop WebView package (for example <code>webview_windows</code>) or open the map page in the browser with <code>url_launcher</code>.</span></div>
</div>
</div>

<div class="warn"><span><b>What was run and what was not:</b> <b>run and checked against the real map</b>: React (bundled with esbuild, mounted in a browser: bays drawn, <code>show</code> and <code>theme</code> props, click callback), ASP.NET Core Razor Pages, Blazor Server (interop, theme, click event back to C#), the C# pusher and Minimal API, and the Python backend and push script. Running them found two real mistakes in earlier text (a Blazor parameter named like its component, and JS interop called before the first render); both are fixed here. <b>Not run</b>: Laravel (PHP is not installed here), Flutter (no Flutter SDK here) and Blazor WebAssembly. They follow the frameworks' documentation; package names and versions change, so check the framework's own documentation if a line does not compile.</span></div>
`,si:`


<p>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 browser library \u0D91\u0D9A\u0D9A\u0DCA \u0DB1\u0DD2\u0DC3\u0DCF \u0DC4\u0DD0\u0DB8 stack \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 \u0D91\u0D9A\u0DB8 \u0DC0\u0DD0\u0DA9 \u0DAF\u0DD9\u0D9A \u0D9A\u0DBB\u0DBA\u0DD2. <b>\u0DC0\u0DD0\u0DA9 1 - \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DD3\u0DB8</b>: scripts \u0D9C\u0DDC\u0DB1\u0DD4 \u0DAF\u0DD9\u0D9A \u0D94\u0DB6\u0DDA \u0DB4\u0DD2\u0DA7\u0DD4 load \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0DAD\u0DD0\u0DB1\u0D9A \u0DAD\u0DB6\u0DCF <code>WarehouseMap.mount()</code> \u0D9A\u0DD0\u0DB3\u0DC0\u0DB1\u0DCA\u0DB1. <b>\u0DC0\u0DD0\u0DA9 2 - \u0DAF\u0DAD\u0DCA\u0DAD \u0DAF\u0DD3\u0DB8</b>: \u0D94\u0DB6\u0DDA \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD package server \u0D91\u0D9A\u0DA7 <b>push</b> \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (<code>POST /api/live</code>), \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA \u0D94\u0DB6\u0DDA\u0DB8 backend \u0D91\u0D9A\u0DDA endpoints \u0DAD\u0DD4\u0DB1 \u0DC3\u0DCF\u0DAF\u0DB1\u0DCA\u0DB1 (\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B). \u0DB4\u0DC4\u0DAD \u0D94\u0DB6\u0DDA stack \u0D91\u0D9A \u0DAD\u0DDD\u0DBB\u0DB1\u0DCA\u0DB1. \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0D9A \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA \u0DB4\u0DB8\u0DAB\u0DD2: URLs, \u0DB1\u0DB8\u0DCA, \u0DAF\u0DAD\u0DCA\u0DAD \u0D94\u0DB6\u0DDA \u0D92\u0DC0\u0DCF\u0DA7 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</p>
<div class="scroll"><table><tr><th>Stack</th><th><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DD3\u0DB8 (\u0DC0\u0DD0\u0DA9 1)</span></th><th><span>\u0DAF\u0DAD\u0DCA\u0DAD \u0DAF\u0DD3\u0DB8 (\u0DC0\u0DD0\u0DA9 2)</span></th></tr>
<tr><td>React</td><td><span>component + <code>useEffect</code></span></td><td><span>\u0D94\u0DB6\u0DDA API / package server</span></td></tr>
<tr><td>ASP.NET Core / Razor Pages</td><td><span><code>.cshtml</code> page + <code>wwwroot</code></span></td><td><span><code>HttpClient</code> push, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA Minimal API endpoints</span></td></tr>
<tr><td>Blazor</td><td><span><code>.razor</code> component + JS interop</span></td><td><span>ASP.NET Core \u0DC0\u0D9C\u0DDA\u0DB8</span></td></tr>
<tr><td>Laravel</td><td><span>Blade view + <code>public/</code></span></td><td><span><code>Http::post</code> push, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA API routes (SSE)</span></td></tr>
<tr><td>Python</td><td><span>Flask / Jinja template</span></td><td><span><code>requests</code> push, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA FastAPI endpoints (SSE)</span></td></tr>
<tr><td>Flutter</td><td><span><code>webview_flutter</code></span></td><td><span><code>http</code> package push</span></td></tr></table></div>

<div class="note"><span>\u0DAD\u0DC0\u0DAD\u0DCA stacks \u0DC0\u0DBD\u0DA7 \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4 \u0D87\u0DAD: <a href="#/integrate/plainjs">\u0DC3\u0DBB\u0DBD HTML \u0DC3\u0DC4 JavaScript</a>, <a href="#/integrate/nodejs">Packages \u0DB1\u0DD0\u0DAD\u0DD2 Node.js</a> \u0DC3\u0DC4 <a href="#/integrate/php">Framework \u0DB1\u0DD0\u0DAD\u0DD2 PHP</a>.</span></div>
<div class="tabs">
<div class="tablist"><button type="button">React</button><button type="button">ASP.NET Core / Razor</button><button type="button">Blazor</button><button type="button">Laravel</button><button type="button">Python</button><button type="button">Flutter</button></div>

<div class="tabpanel">
<h3><span>React (Vite, Next.js, Create React App)</span></h3>
<ol class="steps">
<li><span><b>\u0DB4\u0DC4\u0DC3\u0DD4\u0DB8:</b> package \u0D91\u0D9A install \u0D9A\u0DBB \u0DC3\u0DD6\u0DAF\u0DCF\u0DB1\u0DB8\u0DCA component \u0D91\u0D9A \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, <a href="#/integrate/npm">npm package \u0DBD\u0DD9\u0DC3 install</a> \u0D9A\u0DDC\u0DA7\u0DC3 \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1. \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA <code>src/icons.js</code> \u0DC3\u0DC4 <code>src/warehouse-map.js</code> <code>public/warehouse/</code> \u0DC0\u0DD9\u0DAD copy \u0D9A\u0DBB <code>index.html</code> \u0DC4\u0DD2 \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0D9A\u0DCA load \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (Next.js: layout \u0D91\u0D9A\u0DDA <code>next/script</code>).</span>
<pre data-lang="html" data-file="public/index.html"><code>&lt;script src="%PUBLIC_URL%/warehouse/icons.js"&gt;&lt;/script&gt;
&lt;script src="%PUBLIC_URL%/warehouse/warehouse-map.js"&gt;&lt;/script&gt;</code></pre></li>
<li><span>Component \u0D91\u0D9A. \u0D91\u0DBA \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0D9A\u0DCA mount \u0DC0\u0DD3, <code>theme</code> prop \u0D91\u0D9A \u0D85\u0DB1\u0DD4\u0D9C\u0DB8\u0DB1\u0DBA \u0D9A\u0DBB, bay \u0D91\u0D9A\u0D9A\u0DCA click \u0D9A\u0DC5 \u0DC0\u0DD2\u0DA7 React \u0DA7 \u0DAF\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2.</span>
<pre data-lang="js" data-file="src/WarehouseView.tsx"><code>import { useEffect, useRef } from 'react';

declare const WarehouseMap: any;   // loaded by the script tags

type Props = { warehouse?: string; theme?: 'light' | 'dark' | 'auto'; onBay?: (code: string) =&gt; void };

export default function WarehouseView({ warehouse = 'W1', theme = 'auto', onBay }: Props) {
  const host = useRef&lt;HTMLDivElement&gt;(null);
  const map = useRef&lt;any&gt;(null);

  useEffect(() =&gt; {                          // mount once per warehouse
    let dead = false;
    WarehouseMap.mount(host.current, {
      baseUrl: import.meta.env.VITE_WAREHOUSE_API ?? 'http://127.0.0.1:5173',
      warehouse, theme
    }).then((m: any) =&gt; {
      if (dead) { m.destroy(); return; }
      map.current = m;
      m.on('bayclick', (b: { code: string }) =&gt; onBay?.(b.code));
    });
    return () =&gt; { dead = true; map.current?.destroy(); map.current = null; };
  }, [warehouse]);

  useEffect(() =&gt; { map.current?.setTheme(theme); }, [theme]);   // change theme without remounting

  return &lt;div ref={host} style={{ height: '100vh' }} /&gt;;
}</code></pre></li>
<li><span>\u0D94\u0DB6\u0DDA API \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA <code>.env</code> \u0DC4\u0DD2 \u0DAD\u0DB6\u0DCF package server \u0D91\u0D9A \u0DC3\u0DC4 \u0D94\u0DB6\u0DDA app \u0D91\u0D9A \u0DAF\u0DD9\u0D9A\u0DB8 \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DCA\u0DB1:</span>
<pre data-lang="term"><code>> echo VITE_WAREHOUSE_API=http://127.0.0.1:5173 > .env
> npm run dev</code></pre></li>
</ol>

<p>\u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD: <code>baseUrl</code> \u0DC4\u0DD2 \u0D87\u0DAD\u0DD2 server \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA stream \u0D9A\u0DBB\u0DBA\u0DD2. \u0D94\u0DB6\u0DDA backend \u0D91\u0D9A (\u0D95\u0DB1\u0DD1\u0DB8 \u0DB7\u0DCF\u0DC2\u0DCF\u0DC0\u0D9A\u0DCA, \u0D85\u0DB1\u0DD9\u0D9A\u0DCA tabs \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1) <code>POST /api/live</code> \u0DC0\u0DD9\u0DAD \u0DAF\u0DAD\u0DCA\u0DAD push \u0D9A\u0DBB\u0DBA\u0DD2. React \u0DA7 \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0DBA\u0DD0\u0DC0\u0DD3\u0DB8 \u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA \u0DB1\u0DD0\u0DAD.</p>
</div>

<div class="tabpanel">
<h3><span>ASP.NET Core (Razor Pages \u0DC3\u0DC4 MVC)</span></h3>
<div class="tip"><span><b>\u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5:</b> pusher service \u0D91\u0D9A \u0DC3\u0DC4 Minimal API endpoints \u0DAD\u0DD4\u0DB1 <code>examples/csharp-minimal-api</code> \u0DC4\u0DD2 \u0D87\u0DAD; \u0D91\u0DBA warnings \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0 build \u0DC0\u0DD3 \u0DC3\u0DD0\u0DB6\u0DD1 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DA7 \u0D91\u0DBB\u0DD9\u0DC4\u0DD2\u0DC0 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB \u0DB6\u0DD0\u0DBD\u0DD4\u0DC0\u0DCF (<a href="#/integrate/examples">\u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB</a> \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1).</span></div>
<ol class="steps">
<li><span>Scripts \u0D9C\u0DDC\u0DB1\u0DD4 \u0DAF\u0DD9\u0D9A <code>wwwroot/lib/warehouse/</code> \u0DC0\u0DD9\u0DAD copy \u0D9A\u0DBB package server \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA <code>appsettings.json</code> \u0DC4\u0DD2 \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1.</span>
<pre data-lang="json" data-file="appsettings.json"><code>{
  "Warehouse": { "Api": "http://127.0.0.1:5173", "Code": "W1" }
}</code></pre></li>
<li><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 Razor Page \u0D91\u0D9A\u0D9A\u0DCA:</span>
<pre data-lang="razor" data-file="Pages/Warehouse.cshtml"><code>@page
@inject IConfiguration Config
@{ ViewData["Title"] = "Warehouse"; }

&lt;div id="map" style="height:80vh"&gt;&lt;/div&gt;

@section Scripts {
  &lt;script src="~/lib/warehouse/icons.js"&gt;&lt;/script&gt;
  &lt;script src="~/lib/warehouse/warehouse-map.js"&gt;&lt;/script&gt;
  &lt;script&gt;
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: '@Config["Warehouse:Api"]',
      warehouse: '@Config["Warehouse:Code"]',
      theme: 'auto'
    });
  &lt;/script&gt;
}</code></pre></li>
<li><span>C# \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD push \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8: \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA post \u0D9A\u0DBB\u0DB1 hosted service \u0D91\u0D9A\u0D9A\u0DCA.</span>
<pre data-lang="cs" data-file="WarehousePusher.cs"><code>using System.Net.Http.Json;

public class WarehousePusher(IHttpClientFactory http, IConfiguration cfg, ILogger&lt;WarehousePusher&gt; log) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        var client = http.CreateClient("warehouse");
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(1));
        while (await timer.WaitForNextTickAsync(ct))
        {
            try
            {
                var vehicles = await ReadVehiclesFromYourSystemAsync();      // your code: id, x, y in metres
                var res = await client.PostAsJsonAsync("/api/live",
                    new { warehouse = cfg["Warehouse:Code"], vehicles }, ct);
                res.EnsureSuccessStatusCode();
            }
            catch (Exception e) { log.LogWarning(e, "push failed"); }
        }
    }

    static Task&lt;object[]&gt; ReadVehiclesFromYourSystemAsync() =&gt; Task.FromResult(new object[]
    {
        new { id = "FL-77", type = "forklift", x = 40.2, y = 18.5, status = "to-pick", label = 12 }
    });
}</code></pre>
<pre data-lang="cs" data-file="Program.cs"><code>builder.Services.AddHttpClient("warehouse", c =&gt;
    c.BaseAddress = new Uri(builder.Configuration["Warehouse:Api"]!));
builder.Services.AddHostedService&lt;WarehousePusher&gt;();</code></pre></li>
<li><span>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B - \u0D94\u0DB6\u0DDA\u0DB8 backend: endpoints \u0DAD\u0DD4\u0DB1 Minimal APIs \u0DBD\u0DD9\u0DC3 (stream \u0D91\u0D9A Server-Sent Events). Property \u0DB1\u0DB8\u0DCA camelCase \u0DC0\u0DD3\u0DB8\u0DA7 <code>JsonSerializerDefaults.Web</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span>
<pre data-lang="cs" data-file="Program.cs"><code>using System.Text.Json;

builder.Services.AddCors(o =&gt; o.AddDefaultPolicy(p =&gt; p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));
var app = builder.Build();
app.UseCors();
var web = new JsonSerializerOptions(JsonSerializerDefaults.Web);

app.MapGet("/api/layout", () =&gt; Results.Json(new { warehouses = Layout.All, rackTypes = Layout.RackTypes, items = Layout.Items }, web));

app.MapGet("/api/fill", (string warehouse) =&gt;
    Results.Json(new { version = Stock.Version, bays = Stock.BuildFill(warehouse) }, web));

app.MapGet("/api/stream", async (HttpContext ctx, string warehouse, CancellationToken ct) =&gt;
{
    ctx.Response.Headers.ContentType = "text/event-stream";
    ctx.Response.Headers.CacheControl = "no-cache";
    while (!ct.IsCancellationRequested)
    {
        var json = JsonSerializer.Serialize(Live.BuildSnapshot(warehouse), web);   // see "What data to pass (2)"
        await ctx.Response.WriteAsync($"data: {json}\\n\\n", ct);
        await ctx.Response.Body.FlushAsync(ct);
        await Task.Delay(1000, ct);
    }
});

app.Run();</code></pre></li>
</ol>
</div>

<div class="tabpanel">
<h3><span>Blazor (Server \u0DC3\u0DC4 WebAssembly)</span></h3>

<p>Blazor \u0DA7 library \u0D91\u0D9A \u0D9A\u0DD9\u0DBD\u0DD2\u0DB1\u0DCA\u0DB8 \u0D87\u0DB8\u0DAD\u0DD2\u0DBA \u0DB1\u0DDC\u0DC4\u0DD0\u0D9A; \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF <b>JS interop</b> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2: functions \u0DAD\u0DD4\u0DB1\u0D9A\u0DCA \u0D87\u0DAD\u0DD2 \u0D9A\u0DD4\u0DA9\u0DCF JavaScript \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0D9A\u0DCA \u0DC3\u0DC4 \u0D92\u0DC0\u0DCF \u0D87\u0DB8\u0DAD\u0DD9\u0DB1 <code>.razor</code> component \u0D91\u0D9A\u0D9A\u0DCA.</p>
<ol class="steps">
<li><span>Library \u0D9C\u0DDC\u0DB1\u0DD4 \u0DAF\u0DD9\u0D9A copy \u0D9A\u0DBB \u0DB8\u0DD9\u0DB8 interop \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0 <code>wwwroot</code> \u0DC0\u0DD9\u0DAD \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1:</span>
<pre data-lang="js" data-file="wwwroot/warehouse.js"><code>window.warehouseInterop = {
  mount: async (el, options, dotnetRef) =&gt; {
    const map = await WarehouseMap.mount(el, options);
    map.on('bayclick', b =&gt; dotnetRef.invokeMethodAsync('OnBayClick', b.code));
    el.__map = map;
  },
  setTheme: (el, theme) =&gt; el.__map &amp;&amp; el.__map.setTheme(theme),
  destroy: el =&gt; { if (el.__map) { el.__map.destroy(); el.__map = null; } }
};</code></pre></li>
<li><span>Scripts \u0DAD\u0DD4\u0DB1 load \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1: <code>wwwroot/index.html</code> (WebAssembly) \u0DC4\u0DDD <code>Components/App.razor</code> / <code>Pages/_Host.cshtml</code> (Server).</span>
<pre data-lang="html" data-file="wwwroot/index.html"><code>&lt;script src="warehouse/icons.js"&gt;&lt;/script&gt;
&lt;script src="warehouse/warehouse-map.js"&gt;&lt;/script&gt;
&lt;script src="warehouse.js"&gt;&lt;/script&gt;</code></pre></li>
<li><span>Component \u0D91\u0D9A:</span>
<pre data-lang="razor" data-file="Components/Warehouse.razor"><code>@implements IAsyncDisposable
@inject IJSRuntime JS

&lt;div @ref="host" style="height:80vh"&gt;&lt;/div&gt;
&lt;p&gt;Last clicked bay: @clicked&lt;/p&gt;

@code {
    [Parameter] public string BaseUrl { get; set; } = "http://127.0.0.1:5173";
    [Parameter] public string Code { get; set; } = "W1";          // (a parameter cannot be named like the component)
    [Parameter] public string Theme { get; set; } = "auto";

    ElementReference host;
    DotNetObjectReference&lt;Warehouse&gt;? self;
    string? clicked;
    bool mounted;                          // JS interop works only after the first render (not while pre-rendering)

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (!firstRender) return;
        self = DotNetObjectReference.Create(this);
        await JS.InvokeVoidAsync("warehouseInterop.mount", host,
            new { baseUrl = BaseUrl, warehouse = Code, theme = Theme }, self);
        mounted = true;
    }

    protected override async Task OnParametersSetAsync()
    {
        if (mounted) await JS.InvokeVoidAsync("warehouseInterop.setTheme", host, Theme);
    }

    [JSInvokable]
    public void OnBayClick(string code) { clicked = code; StateHasChanged(); }

    public async ValueTask DisposeAsync()
    {
        if (mounted) await JS.InvokeVoidAsync("warehouseInterop.destroy", host);
        self?.Dispose();
    }
}</code></pre></li>
</ol>

<p>Blazor \u0DC3\u0DB3\u0DC4\u0DCF \u0DAF\u0DAD\u0DCA\u0DAD: \u0D94\u0DB6\u0DDA .NET backend \u0D91\u0D9A\u0DD9\u0DB1\u0DCA ASP.NET Core tab \u0D91\u0D9A\u0DDA <code>WarehousePusher</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA push \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. Blazor WebAssembly app \u0D91\u0D9A browser \u0D91\u0D9A\u0DDA \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF package server \u0D91\u0D9A \u0D91\u0DBA\u0DA7 \u0D89\u0DA9 \u0DAF\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4\u0DBA\u0DD2 (CORS \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD\u0DBA\u0DD2).</p>
</div>

<div class="tabpanel">
<h3><span>Laravel (PHP)</span></h3>
<ol class="steps">
<li><span>Scripts \u0D9C\u0DDC\u0DB1\u0DD4 \u0DAF\u0DD9\u0D9A <code>public/warehouse/</code> \u0DC0\u0DD9\u0DAD copy \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. Server \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA <code>.env</code> \u0DC3\u0DC4 <code>config/services.php</code> \u0DC4\u0DD2 \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1.</span>
<pre data-lang="ini" data-file=".env"><code>WAREHOUSE_API=http://127.0.0.1:5173
WAREHOUSE_CODE=W1</code></pre>
<pre data-lang="php" data-file="config/services.php"><code>'warehouse' =&gt; [
    'url'  =&gt; env('WAREHOUSE_API', 'http://127.0.0.1:5173'),
    'code' =&gt; env('WAREHOUSE_CODE', 'W1'),
],</code></pre></li>
<li><span>Route \u0DC3\u0DC4 Blade view:</span>
<pre data-lang="php" data-file="routes/web.php"><code>use Illuminate\\Support\\Facades\\Route;

Route::view('/warehouse', 'warehouse');</code></pre>
<pre data-lang="html" data-file="resources/views/warehouse.blade.php"><code>&lt;!doctype html&gt;
&lt;html&gt;
&lt;head&gt;&lt;meta charset="utf-8"&gt;&lt;title&gt;Warehouse&lt;/title&gt;&lt;style&gt;html,body,#map{height:100%;margin:0}&lt;/style&gt;&lt;/head&gt;
&lt;body&gt;
  &lt;div id="map"&gt;&lt;/div&gt;
  &lt;script src="{{ asset('warehouse/icons.js') }}"&gt;&lt;/script&gt;
  &lt;script src="{{ asset('warehouse/warehouse-map.js') }}"&gt;&lt;/script&gt;
  &lt;script&gt;
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: "{{ config('services.warehouse.url') }}",
      warehouse: "{{ config('services.warehouse.code') }}",
      theme: 'auto'
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre></li>
<li><span>Laravel \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA HTTP client \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD push \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0D91\u0DBA \u0DC3\u0DD1\u0DB8 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DB8 loop \u0DC0\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF \u0DAF\u0DD2\u0D9C\u0DD4 process \u0D91\u0D9A\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 (Supervisor \u0DC4\u0DDD systemd) \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span>
<pre data-lang="php" data-file="app/Console/Commands/WarehousePush.php"><code>&lt;?php
namespace App\\Console\\Commands;

use Illuminate\\Console\\Command;
use Illuminate\\Support\\Facades\\Http;

class WarehousePush extends Command
{
    protected $signature = 'warehouse:push';
    protected $description = 'Send live positions to the warehouse map';

    public function handle(): int
    {
        $url = config('services.warehouse.url') . '/api/live';
        while (true) {
            $vehicles = $this-&gt;readFromYourSystem();   // [['id' =&gt; 'FL-77', 'x' =&gt; 40.2, 'y' =&gt; 18.5, 'type' =&gt; 'forklift'], ...]
            $res = Http::timeout(3)-&gt;post($url, [
                'warehouse' =&gt; config('services.warehouse.code'),
                'vehicles'  =&gt; $vehicles,
            ]);
            if ($res-&gt;failed()) { $this-&gt;warn('push failed: ' . $res-&gt;status()); }
            sleep(1);
        }
    }

    private function readFromYourSystem(): array
    {
        return [['id' =&gt; 'FL-77', 'type' =&gt; 'forklift', 'x' =&gt; 40.2, 'y' =&gt; 18.5, 'status' =&gt; 'to-pick']];
    }
}</code></pre>
<pre data-lang="bash"><code>$ php artisan warehouse:push</code></pre></li>
<li><span>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B - <code>routes/api.php</code> \u0DC4\u0DD2 \u0D94\u0DB6\u0DDA\u0DB8 endpoints (stream \u0D91\u0D9A Server-Sent Events; <code>config/cors.php</code> \u0DC4\u0DD2 <code>api/*</code> \u0DC3\u0DB3\u0DC4\u0DCF CORS \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1). \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D94\u0DB6\u0DDA \u0D85\u0DA9\u0DC0\u0DD2\u0DBA\u0DDA <code>/api/layout</code>, <code>/api/fill</code>, <code>/api/stream</code> \u0D87\u0DB8\u0DAD\u0DBA\u0DD2.</span>
<pre data-lang="php" data-file="routes/api.php"><code>&lt;?php
use Illuminate\\Http\\Request;
use Illuminate\\Support\\Facades\\Route;

Route::get('/layout', fn () =&gt; response()-&gt;json([
    'warehouses' =&gt; WarehouseData::warehouses(),
    'rackTypes'  =&gt; WarehouseData::rackTypes(),
    'items'      =&gt; WarehouseData::items(),
]));

Route::get('/fill', fn (Request $r) =&gt; response()-&gt;json([
    'version' =&gt; WarehouseData::fillVersion(),
    'bays'    =&gt; WarehouseData::fill($r-&gt;query('warehouse')),
]));

Route::get('/stream', function (Request $r) {
    return response()-&gt;stream(function () use ($r) {
        while (! connection_aborted()) {
            echo 'data: ' . json_encode(WarehouseData::snapshot($r-&gt;query('warehouse'))) . "\\n\\n";
            @ob_flush(); flush();
            sleep(1);
        }
    }, 200, [
        'Content-Type'      =&gt; 'text/event-stream',
        'Cache-Control'     =&gt; 'no-cache',
        'X-Accel-Buffering' =&gt; 'no',
    ]);
});</code></pre></li>
</ol>
</div>

<div class="tabpanel">
<h3><span>Python (Flask, FastAPI, scripts)</span></h3>
<div class="tip"><span><b>\u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5:</b> \u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B \u0DC3\u0DC4 push script \u0D91\u0D9A\u0DDA \u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB, \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0D85\u0DB1\u0DD4\u0DC0\u0DCF\u0DAF\u0DBA\u0D9A\u0DCA <code>examples/python-fastapi</code> \u0DC4\u0DD2 \u0D87\u0DAD (<a href="#/integrate/examples">\u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB</a> \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1).</span></div>
<ol class="steps">
<li><span>Flask page \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1\u0DCA\u0DB1 (\u0D9C\u0DDC\u0DB1\u0DD4 \u0DAF\u0DD9\u0D9A <code>static/warehouse/</code> \u0DC0\u0DD9\u0DAD copy \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1):</span>
<pre data-lang="py" data-file="app.py"><code>from flask import Flask, render_template

app = Flask(__name__)
WAREHOUSE_API = "http://127.0.0.1:5173"

@app.get("/warehouse")
def warehouse():
    return render_template("warehouse.html", api=WAREHOUSE_API, code="W1")</code></pre>
<pre data-lang="html" data-file="templates/warehouse.html"><code>&lt;div id="map" style="height:100vh"&gt;&lt;/div&gt;
&lt;script src="{{ url_for('static', filename='warehouse/icons.js') }}"&gt;&lt;/script&gt;
&lt;script src="{{ url_for('static', filename='warehouse/warehouse-map.js') }}"&gt;&lt;/script&gt;
&lt;script&gt;
  WarehouseMap.mount(document.getElementById('map'), {
    baseUrl: "{{ api }}", warehouse: "{{ code }}", theme: "auto"
  });
&lt;/script&gt;</code></pre></li>
<li><span><code>requests</code> \u0DC3\u0DB8\u0D9F \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD push \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (script \u0D91\u0D9A\u0D9A\u0DCA, service \u0D91\u0D9A\u0D9A\u0DCA, scanners \u0D85\u0DC3\u0DBD Raspberry Pi \u0D91\u0D9A\u0D9A\u0DCA ...):</span>
<pre data-lang="py" data-file="push_live.py"><code>import time
import requests

API = "http://127.0.0.1:5173"

def read_positions():
    # your code: ask the PLC / RTLS / database; x and y are metres from the top-left corner
    return [{"id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "status": "to-pick", "label": 12}]

while True:
    try:
        r = requests.post(f"{API}/api/live",
                          json={"warehouse": "W1", "vehicles": read_positions()}, timeout=3)
        r.raise_for_status()
    except requests.RequestException as e:
        print("push failed:", e)
    time.sleep(1)</code></pre>
<pre data-lang="py" data-file="other_calls.py"><code># other things you can send
requests.post(f"{API}/api/picks", json={"warehouse": "W1", "sku": "ITM-004", "qty": 15})
requests.post(f"{API}/api/movements", json={"code": "W1-R01-BY001-S1-BN1", "type": "return", "qty": 3})
requests.post(f"{API}/api/gates/events", json={"gate": "W1-OUT-2", "status": "closed", "reason": "Dock leveller under repair"})
print(requests.get(f"{API}/api/live", params={"warehouse": "W1"}).json()["stats"])</code></pre></li>
<li><span>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B - FastAPI \u0DC3\u0DB8\u0D9F \u0D94\u0DB6\u0DDA\u0DB8 backend (endpoints \u0DAD\u0DD4\u0DB1, stream \u0D91\u0D9A Server-Sent Events \u0DBD\u0DD9\u0DC3):</span>
<pre data-lang="term"><code>> pip install fastapi uvicorn
> uvicorn main:app --port 3000</code></pre>
<pre data-lang="py" data-file="main.py"><code>import asyncio, json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

@app.get("/api/layout")
def layout():
    return {"warehouses": load_warehouses(), "rackTypes": load_rack_types(), "items": load_items()}

@app.get("/api/fill")
def fill(warehouse: str):
    return {"version": stock_version(), "bays": build_fill(warehouse)}

@app.get("/api/stream")
async def stream(warehouse: str):
    async def events():
        while True:
            yield f"data: {json.dumps(build_snapshot(warehouse))}\\n\\n"
            await asyncio.sleep(1)
    return StreamingResponse(events(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})</code></pre></li>
</ol>
</div>

<div class="tabpanel">
<h3><span>Flutter (Android, iOS, web, desktop)</span></h3>

<p>Flutter \u0DC4\u0DD2 package \u0D91\u0D9A\u0DDA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1 <b>WebView</b> \u0D91\u0D9A\u0D9A\u0DCA \u0DAD\u0DD4\u0DC5 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DCF, <code>http</code> package \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DC0\u0DBA\u0DD2. Package server \u0D91\u0D9A\u0DDA <code>/</code> \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DB8\u0DAB\u0DD2, \u0D91\u0DBA <code>window.map</code> \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DBA\u0DD2; \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF Flutter \u0DA7 JavaScript \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0D91\u0DBA \u0DB4\u0DCF\u0DBD\u0DB1\u0DBA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A.</p>
<ol class="steps">
<li><span>Packages \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1:</span>
<pre data-lang="term"><code>> flutter pub add webview_flutter http</code></pre></li>
<li><span>Page \u0D91\u0D9A. Android emulator \u0D91\u0D9A\u0DA7 \u0D94\u0DB6\u0DDA \u0DB4\u0DBB\u0DD2\u0D9C\u0DAB\u0D9A\u0DBA <code>10.0.2.2</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DC5\u0D9F\u0DCF\u0DC0\u0DDA (iOS simulator \u0DC3\u0DC4 desktop \u0DC0\u0DBD <code>127.0.0.1</code>, \u0DC3\u0DD0\u0DB6\u0DD1 \u0DAF\u0DD4\u0DBB\u0D9A\u0DAE\u0DB1\u0DBA\u0D9A PC \u0D91\u0D9A\u0DDA LAN \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA).</span>
<pre data-lang="dart" data-file="lib/warehouse_page.dart"><code>import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

const mapUrl = 'http://10.0.2.2:5173/?theme=auto&amp;hide=legend';

class WarehousePage extends StatefulWidget {
  const WarehousePage({super.key});
  @override
  State&lt;WarehousePage&gt; createState() =&gt; _WarehousePageState();
}

class _WarehousePageState extends State&lt;WarehousePage&gt; {
  late final WebViewController controller;
  String clicked = '-';

  @override
  void initState() {
    super.initState();
    controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..addJavaScriptChannel('Flutter', onMessageReceived: (m) =&gt; setState(() =&gt; clicked = m.message))
      ..setNavigationDelegate(NavigationDelegate(
        onPageFinished: (_) =&gt; controller.runJavaScript(
            "const t = setInterval(() =&gt; { if (window.map) { clearInterval(t); "
            "map.on('bayclick', b =&gt; Flutter.postMessage(b.code)); } }, 300);"),
      ))
      ..loadRequest(Uri.parse(mapUrl));
  }

  Future&lt;void&gt; setTheme(String theme) =&gt; controller.runJavaScript("window.map &amp;&amp; map.setTheme('$theme')");

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text('Warehouse - bay: $clicked'), actions: [
        IconButton(icon: const Icon(Icons.dark_mode), onPressed: () =&gt; setTheme('dark')),
        IconButton(icon: const Icon(Icons.light_mode), onPressed: () =&gt; setTheme('light')),
      ]),
      body: WebViewWidget(controller: controller),
    );
  }
}</code></pre></li>
<li><span>App \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1 (\u0D8B\u0DAF\u0DCF: scanner \u0D91\u0D9A\u0D9A\u0DCA \u0DC4\u0DDD tablet \u0D91\u0D9A\u0D9A\u0DCA \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1\u0DBA \u0DBA\u0DC0\u0DBA\u0DD2):</span>
<pre data-lang="dart" data-file="lib/push.dart"><code>import 'dart:convert';
import 'package:http/http.dart' as http;

Future&lt;void&gt; pushPosition(double x, double y) async {
  final res = await http.post(
    Uri.parse('http://10.0.2.2:5173/api/live'),
    headers: {'Content-Type': 'application/json'},
    body: jsonEncode({
      'warehouse': 'W1',
      'workers': [{'id': 'TAB-1', 'x': x, 'y': y, 'name': 'Tablet 1', 'status': 'to-pick'}],
    }),
  );
  if (res.statusCode != 200) throw Exception('push failed: \${res.statusCode}');
}</code></pre></li>
<li><span>\u0DC3\u0DBB\u0DBD <code>http://</code> \u0DC4\u0DBB\u0DC4\u0DCF development \u0DC3\u0DB3\u0DC4\u0DCF \u0D85\u0DC0\u0DC3\u0DBB \u0D95\u0DB1. Android: <code>AndroidManifest.xml</code> \u0DC4\u0DD2 <code>&lt;application&gt;</code> tag \u0D91\u0D9A\u0DA7 <code>android:usesCleartextTraffic="true"</code> (\u0DC3\u0DC4 <code>INTERNET</code> \u0D85\u0DC0\u0DC3\u0DBB\u0DBA) \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. iOS: <code>Info.plist</code> \u0DC4\u0DD2 App Transport Security exception \u0D91\u0D9A\u0D9A\u0DCA \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. Production \u0DC4\u0DD2 <b>https</b> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0DC3\u0DD0\u0DB6\u0DD1 \u0DAF\u0DD4\u0DBB\u0D9A\u0DAE\u0DB1\u0DBA\u0D9A\u0DA7 package server \u0D91\u0D9A <code>HOST=0.0.0.0</code> \u0DC3\u0DB8\u0D9F \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DCA\u0DB1.</span></li>
</ol>
<div class="note"><span><b>Flutter web \u0DC3\u0DC4 desktop:</b> Flutter web \u0DC4\u0DA7 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 <code>iframe</code> \u0D91\u0D9A\u0D9A (<code>HtmlElementView</code>) \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DA7 \u0DC3\u0DB6\u0DD0\u0DB3\u0DD2\u0DBA\u0D9A\u0DCA \u0DAF\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A. <code>webview_flutter</code> Android, iOS, macOS \u0DC3\u0DB3\u0DC4\u0DCF; Windows \u0DC3\u0DC4 Linux \u0DC0\u0DBD desktop WebView package \u0D91\u0D9A\u0D9A\u0DCA (\u0D8B\u0DAF\u0DCF: <code>webview_windows</code>) \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA <code>url_launcher</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA browser \u0D91\u0D9A\u0DDA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></div>
</div>
</div>

<div class="warn"><span><b>\u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5 \u0DAF\u0DDA \u0DC3\u0DC4 \u0DB1\u0DDC\u0D9A\u0DC5 \u0DAF\u0DDA:</b> <b>\u0DC3\u0DD0\u0DB6\u0DD1 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DA7 \u0D91\u0DBB\u0DD9\u0DC4\u0DD2\u0DC0 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5</b>: React (esbuild \u0DC3\u0DB8\u0D9F bundle \u0D9A\u0DBB browser \u0D91\u0D9A\u0D9A mount \u0D9A\u0DC5\u0DCF: bays \u0D87\u0DB3\u0DD3\u0DB8, <code>show</code> \u0DC3\u0DC4 <code>theme</code> props, click callback), ASP.NET Core Razor Pages, Blazor Server (interop, theme, click event \u0D91\u0D9A C# \u0DC0\u0DD9\u0DAD \u0D86\u0DB4\u0DC3\u0DD4), C# pusher \u0DC3\u0DC4 Minimal API, \u0DC3\u0DC4 Python backend \u0DC3\u0DC4 push script. \u0D92\u0DC0\u0DCF \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DD9\u0DB1\u0DCA \u0D9A\u0DBD\u0DD2\u0DB1\u0DCA \u0DB4\u0DCF\u0DA8\u0DBA\u0DDA \u0DC3\u0DD0\u0DB6\u0DD1 \u0DC0\u0DD0\u0DBB\u0DAF\u0DD2 \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA \u0DC4\u0DB8\u0DD4 \u0DC0\u0DD2\u0DBA (component \u0D91\u0D9A\u0DDA\u0DB8 \u0DB1\u0DB8 \u0D87\u0DAD\u0DD2 Blazor parameter \u0D91\u0D9A\u0D9A\u0DCA, \u0DC3\u0DC4 \u0DB4\u0DC5\u0DB8\u0DD4 render \u0D91\u0D9A\u0DA7 \u0DB4\u0DD9\u0DBB JS interop \u0D9A\u0DD0\u0DB3\u0DC0\u0DD3\u0DB8); \u0DAF\u0DD9\u0D9A\u0DB8 \u0DB8\u0DD9\u0DC4\u0DD2 \u0DB1\u0DD2\u0DC0\u0DD0\u0DBB\u0DAF\u0DD2 \u0D9A\u0DBB \u0D87\u0DAD. <b>\u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DB1\u0DDC\u0D9A\u0DC5</b>: Laravel (\u0DB8\u0DD9\u0DC4\u0DD2 PHP install \u0D9A\u0DBB \u0DB1\u0DD0\u0DAD), Flutter (\u0DB8\u0DD9\u0DC4\u0DD2 Flutter SDK \u0DB1\u0DD0\u0DAD) \u0DC3\u0DC4 Blazor WebAssembly. \u0D92\u0DC0\u0DCF framework \u0DBD\u0DDA\u0D9B\u0DB1 \u0D85\u0DB1\u0DD4\u0D9C\u0DB8\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2; package \u0DB1\u0DB8\u0DCA \u0DC3\u0DC4 versions \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0D9A\u0DCA compile \u0DB1\u0DDC\u0DC0\u0DD4\u0DAB\u0DDC\u0DAD\u0DCA framework \u0D91\u0D9A\u0DDA\u0DB8 \u0DBD\u0DDA\u0D9B\u0DB1\u0DBA \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1.</span></div>
`}},npm:{id:"npm",cat:"integrate",title:{en:"Install as an npm package: git, npm and React",si:"npm package \u0D91\u0D9A\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 install \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8: git, npm \u0DC3\u0DC4 React"},html:{en:`

<p>The package is ready to be installed like any other library. It has: the map library (<code>main</code>), a <b>React component</b> (<code>/react</code>), <b>TypeScript types</b>, the sample data (<code>/data/*</code>, <code>/schema/*</code>) and a command that starts the demo server (<code>warehouse-map-server</code>). It was tested: <code>npm pack</code>, install into a clean project, import in Node, render the React component on the server (SSR), compile TypeScript, and run the server command.</p>

<h3><span>What the package exposes</span></h3>
<table><tr><th><span>You write</span></th><th><span>You get</span></th></tr>
<tr><td><code>import WarehouseMap from '@axivora-mind/warehouse-map'</code></td><td><span>The library (<code>mount</code>, <code>setTheme</code> ...) with TypeScript types.</span></td></tr>
<tr><td><code>import { WarehouseView } from '@axivora-mind/warehouse-map/react'</code></td><td><span>The React component (needs React 17+).</span></td></tr>
<tr><td><code>import rackTypes from '@axivora-mind/warehouse-map/data/rack-types.json'</code></td><td><span>Sample data and JSON schemas.</span></td></tr>
<tr><td><code>npx warehouse-map-server 5173</code></td><td><span>Starts the demo / live server (map page, API, docs).</span></td></tr></table>

<h3><span>Step 1 - Name the package</span></h3>
<p>Open <code>package.json</code> and change these three lines. <code>name</code> must be unique on npm: use your own scope (<code>@axivora-mind/warehouse-map</code>) or a plain unique name.</p>

<pre data-lang="json" data-file="package.json"><code>{
  "name": "@axivora-mind/warehouse-map",
  "version": "1.1.0",
  "license": "MIT",
  "repository": { "type": "git", "url": "git+https://github.com/Axivora-Mind/Warehouse-Map-Provider.git" }
}</code></pre>
<p>Choose the licence yourself (the file says <code>UNLICENSED</code>, meaning nobody may use it). In the docs, replace <code>@axivora-mind/warehouse-map</code> with your name.</p>


<h3><span>Step 2 - Put it in git</span></h3>
<p>Create an empty repository on GitHub (or GitLab, Azure DevOps) first, then:</p>

<pre data-lang="term"><code>> cd warehouse-package
> git init
> git add .
> git commit -m "Warehouse map package 1.1.0"
> git branch -M main
> git remote add origin https://github.com/Axivora-Mind/Warehouse-Map-Provider.git
> git push -u origin main
> git tag v1.1.0
> git push origin v1.1.0</code></pre>
<p>The tag <code>v1.1.0</code> is the version people can install. Do not commit <code>node_modules</code>. Add a <code>.gitignore</code> file (already included in the package folder).</p>


<h3><span>Step 3a - Install straight from git (no npm account needed)</span></h3>
<pre data-lang="term"><code># public repository, a tag
> npm install github:Axivora-Mind/Warehouse-Map-Provider#v1.1.0
# or the full address
> npm install git+https://github.com/Axivora-Mind/Warehouse-Map-Provider.git#v1.1.0
# private repository over SSH (needs your SSH key on GitHub)
> npm install git+ssh://git@github.com/Axivora-Mind/Warehouse-Map-Provider.git#v1.1.0</code></pre>
<p>npm adds a line to your project's <code>package.json</code> (<code>"@axivora-mind/warehouse-map": "github:Axivora-Mind/Warehouse-Map-Provider#v1.1.0"</code>), so the whole team gets the same version with <code>npm install</code>. The package has no build step, so installing from git works as it is.</p>


<h3><span>Step 3b - Publish to npm</span></h3>
<pre data-lang="term"><code>> npm login
> npm pack --dry-run                       # see the files that will be published (about 30 files)
> npm publish --access public              # first time, for a scoped name (@axivora-mind/...)
+ @axivora-mind/warehouse-map@1.1.0</code></pre>
<ul><li><code>prepublishOnly</code> runs <code>npm run build</code> (validate + bundle) before publishing, so a broken data file stops the publish.</li><li>If your npm account has 2-factor authentication, npm asks for the one-time code.</li><li>Every publish needs a <b>new version</b>: <code>npm version patch</code> (1.1.1), <code>npm version minor</code> (1.2.0) or <code>npm version major</code>, then <code>git push --follow-tags</code> and <code>npm publish</code>.</li><li>Private use: <code>npm publish</code> with <code>"publishConfig": { "access": "restricted" }</code> (paid npm plan), or a private registry such as GitHub Packages or Verdaccio (<code>npm publish --registry https://your-registry</code>).</li></ul>

<div class="warn"><span><b>I did not publish or push anything.</b> Publishing to npm and pushing to git are public actions with your account, so those commands are for you to run.</span></div>

<h3><span>Step 4 - Use it in your React project</span></h3>
<pre data-lang="term"><code># inside your React project
> npm install @axivora-mind/warehouse-map
# start the live / demo server in a second terminal (it ships inside the package)
> npx warehouse-map-server 5173
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<pre data-lang="js" data-file="src/App.tsx"><code>import { useState } from 'react';
import { WarehouseView } from '@axivora-mind/warehouse-map/react';

export default function App() {
  const [theme, setTheme] = useState&lt;'light' | 'dark'&gt;('light');
  const [bay, setBay] = useState('-');

  return (
    &lt;div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}&gt;
      &lt;div style={{ padding: 8 }}&gt;
        Bay: {bay}
        &lt;button onClick={() =&gt; setTheme(theme === 'dark' ? 'light' : 'dark')}&gt;Theme&lt;/button&gt;
      &lt;/div&gt;
      &lt;WarehouseView
        style={{ flex: 1 }}
        baseUrl="http://127.0.0.1:5173"       // your server (the one from npx warehouse-map-server)
        warehouse="W1"
        theme={theme}
        show={{ legend: false, themeButton: false }}   // hide what you do not need
        onBayClick={b =&gt; setBay(b.code)}
      /&gt;
    &lt;/div&gt;
  );
}</code></pre>
<p>Props: <code>baseUrl</code>, <code>warehouse</code>, <code>theme</code>, <code>colorMode</code>, <code>entities</code>, <code>show</code>, <code>options</code> (any mount option), <code>className</code>, <code>style</code>, and the callbacks <code>onReady(map)</code>, <code>onBayClick</code>, <code>onWarehouseChange</code>, <code>onThemeChange</code>, <code>onLive(snapshot)</code>, <code>onError</code>. Changing <code>theme</code>, <code>show</code>, <code>colorMode</code> or <code>entities</code> updates the map without reloading; changing <code>baseUrl</code> or <code>warehouse</code> mounts it again. The component needs a parent with a height.</p>

<ul><li><b>Next.js / SSR:</b> importing is safe on the server (it does nothing until the browser mounts it). In the App Router add <code>'use client'</code> at the top of the file that uses <code>WarehouseView</code>.</li><li><b>TypeScript:</b> types are included, nothing else to install. A wrong variable name in <code>show</code> is a compile error.</li><li><b>Your own live data:</b> your backend sends it to the server with <code>POST /api/live</code> (see "What data to pass (2)"). The React app only shows it.</li></ul>


<h3><span>Step 3c - Publish automatically from GitHub (recommended)</span></h3>
<p>Instead of typing <code>npm publish</code> yourself, let GitHub do it every time you push a version tag. The file <code>.github/workflows/publish.yml</code> is already in the package: it runs the data check and the tests and only then publishes.</p>

<pre data-lang="bash"><code># one time
#  1. npmjs.com -> your picture -> Access Tokens -> Generate New Token -> "Automation"  (copy it)
#  2. GitHub repo -> Settings -> Secrets and variables -> Actions -> New secret -> name NPM_TOKEN, value = the token

# every release
npm version patch                      # 1.1.0 -> 1.1.1  (minor = new feature, major = breaking change); this also makes the git tag
git push origin main --follow-tags     # the tag v1.1.1 starts the workflow; watch it in the Actions tab</code></pre>
<h3><span>Step 5 - Deploy the server (so your apps can reach it)</span></h3>
<p>The map is a browser library, but the live data comes from the package server (<code>npm start</code>) or from your own backend. To use it for real, run the server on a machine that stays on, protect it with an API key, and put it behind https.</p>

<div class="tabs">
<div class="tablist"><button type="button">Docker</button><button type="button">Windows / Linux / macOS</button><button type="button">nginx + https</button></div>
<div class="tabpanel"><pre data-lang="bash"><code>docker build -t warehouse-map .
docker run -d --name warehouse-map -p 5173:5173 -e API_KEY=change-me -e MODE=external -e CORS_ORIGIN=https://app.example.com -v wm-data:/data --restart unless-stopped warehouse-map

# or with the compose file in the package (put API_KEY=... in a .env file next to it)
docker compose up -d
docker compose logs -f</code></pre></div>
<div class="tabpanel"><pre data-lang="bash"><code># Node.js 18 or newer must be installed
npm install @axivora-mind/warehouse-map
HOST=0.0.0.0 API_KEY=change-me MODE=external STATE_FILE=state/state.json npx warehouse-map-server 5173   # Linux / macOS

# keep it running after you close the window (any OS)
npm install -g pm2
pm2 start "npx warehouse-map-server 5173" --name warehouse-map
pm2 save &amp;&amp; pm2 startup                      # starts again after a reboot

# Windows (PowerShell):  $env:HOST="0.0.0.0"; $env:API_KEY="change-me"; npx warehouse-map-server 5173</code></pre></div>
<div class="tabpanel"><pre data-lang="nginx"><code>server {
  listen 443 ssl http2;
  server_name map.example.com;
  ssl_certificate     /etc/letsencrypt/live/map.example.com/fullchain.pem;     # sudo certbot --nginx -d map.example.com
  ssl_certificate_key /etc/letsencrypt/live/map.example.com/privkey.pem;
  location / {
    proxy_pass http://127.0.0.1:5173;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header Connection "";          # keeps the live stream (/api/stream) open
    proxy_buffering off;
    proxy_read_timeout 1h;
  }
}</code></pre></div>
</div>
<table><tr><th><span>Before you go live</span></th><th><span>Why</span></th></tr>
<tr><td><code>API_KEY</code></td><td><span>Writes (<code>POST</code>) need the key in the header <code>X-API-Key</code>. Add <code>PROTECT_READS=1</code> to protect reads too. In a browser page, never put the key in public code: let your own backend call the package server, or use a read-only key through your proxy.</span></td></tr>
<tr><td><code>CORS_ORIGIN</code></td><td><span>Set it to your site (<code>https://app.example.com</code>), not <code>*</code>.</span></td></tr>
<tr><td><code>MODE=external</code></td><td><span>Turns the demo simulation off: only your own data is shown.</span></td></tr>
<tr><td><code>STATE_FILE</code></td><td><span>Keeps stock and gates after a restart (in Docker it is <code>/data/state.json</code> on a volume).</span></td></tr>
<tr><td><code>GET /api/health</code></td><td><span>Use it for uptime checks and the load balancer.</span></td></tr></table>
<h3><span>If something goes wrong</span></h3>
<table><tr><th><span>Message</span></th><th><span>Fix</span></th></tr>
<tr><td><code>403 Forbidden ... You do not have permission to publish</code></td><td><span>The name is taken or is not yours. Use your own scope: <code>@axivora-mind/warehouse-map</code> and <code>--access public</code>.</span></td></tr>
<tr><td><code>You cannot publish over the previously published versions</code></td><td><span>That version number is used. Run <code>npm version patch</code> first.</span></td></tr>
<tr><td><code>EOTP</code></td><td><span>Two-factor is on: add <code>--otp=123456</code> (the code of your authenticator app) or use an Automation token.</span></td></tr>
<tr><td><code>ERR_CONNECTION_REFUSED</code> <span>in the page</span></td><td><span>The server is not running or <code>baseUrl</code> is wrong.</span></td></tr>
<tr><td><code>blocked by CORS policy</code></td><td><span>Set <code>CORS_ORIGIN</code> to the address of your page.</span></td></tr>
<tr><td><code>401 Unauthorized</code></td><td><span>Send <code>X-API-Key</code> (or pass <code>apiKey</code> to the map for the Picked button).</span></td></tr></table>
<h3><span>Develop locally without publishing</span></h3>
<pre data-lang="term"><code># install from the folder (a copy)
> npm install ../warehouse-package
# or link it, so edits show up at once
> cd ../warehouse-package &amp;&amp; npm link
> cd ../my-react-app &amp;&amp; npm link @axivora-mind/warehouse-map</code></pre>
`,si:`


<p>Package \u0D91\u0D9A \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0D95\u0DB1\u0DD1\u0DB8 library \u0D91\u0D9A\u0D9A\u0DCA \u0DC0\u0D9C\u0DDA install \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0DBD\u0DD9\u0DC3 \u0DC3\u0DD6\u0DAF\u0DCF\u0DB1\u0DB8\u0DCA. \u0D91\u0DC4\u0DD2 \u0D87\u0DAD: \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 library \u0D91\u0D9A (<code>main</code>), <b>React component</b> \u0D91\u0D9A\u0D9A\u0DCA (<code>/react</code>), <b>TypeScript types</b>, \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB \u0DAF\u0DAD\u0DCA\u0DAD (<code>/data/*</code>, <code>/schema/*</code>) \u0DC3\u0DC4 demo server \u0D91\u0D9A \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DCA\u0DB1 \u0DC0\u0DD2\u0DB0\u0DCF\u0DB1\u0DBA\u0D9A\u0DCA (<code>warehouse-map-server</code>). \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5\u0DCF: <code>npm pack</code>, \u0DB4\u0DD2\u0DBB\u0DD2\u0DC3\u0DD2\u0DAF\u0DD4 project \u0D91\u0D9A\u0D9A\u0DA7 install, Node \u0DC4\u0DD2 import, React component \u0D91\u0D9A server \u0D91\u0D9A\u0DDA render (SSR), TypeScript compile, \u0DC3\u0DC4 server \u0DC0\u0DD2\u0DB0\u0DCF\u0DB1\u0DBA \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA.</p>
<h3><span>Package \u0D91\u0D9A \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1 \u0DAF\u0DDA</span></h3>
<table><tr><th><span>\u0D94\u0DB6 \u0DBD\u0DD2\u0DBA\u0DB1\u0DCA\u0DB1\u0DDA</span></th><th><span>\u0DBD\u0DD0\u0DB6\u0DD9\u0DB1\u0DCA\u0DB1\u0DDA</span></th></tr>
<tr><td><code>import WarehouseMap from '@axivora-mind/warehouse-map'</code></td><td><span>Library \u0D91\u0D9A (<code>mount</code>, <code>setTheme</code> ...) TypeScript types \u0DC3\u0DB8\u0D9F.</span></td></tr>
<tr><td><code>import { WarehouseView } from '@axivora-mind/warehouse-map/react'</code></td><td><span>React component \u0D91\u0D9A (React 17+ \u0D95\u0DB1).</span></td></tr>
<tr><td><code>import rackTypes from '@axivora-mind/warehouse-map/data/rack-types.json'</code></td><td><span>\u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DC4 JSON schemas.</span></td></tr>
<tr><td><code>npx warehouse-map-server 5173</code></td><td><span>Demo / live server \u0D91\u0D9A \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DD3 (\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0, API, docs).</span></td></tr></table>

<h3><span>\u0DB4\u0DD2\u0DBA\u0DC0\u0DBB 1 - Package \u0D91\u0D9A\u0DA7 \u0DB1\u0DB8 \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1</span></h3>

<p><code>package.json</code> \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB \u0DB8\u0DD9\u0DB8 \u0DB4\u0DDA\u0DC5\u0DD2 \u0DAD\u0DD4\u0DB1 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. <code>name</code> npm \u0DC4\u0DD2 \u0D85\u0DAF\u0DCA\u0DC0\u0DD2\u0DAD\u0DD3\u0DBA \u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4\u0DBA: \u0D94\u0DB6\u0DDA\u0DB8 scope \u0D91\u0D9A\u0D9A\u0DCA (<code>@axivora-mind/warehouse-map</code>) \u0DC4\u0DDD \u0D85\u0DAF\u0DCA\u0DC0\u0DD2\u0DAD\u0DD3\u0DBA \u0DC3\u0DBB\u0DBD \u0DB1\u0DB8\u0D9A\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</p>
<pre data-lang="json" data-file="package.json"><code>{
  "name": "@axivora-mind/warehouse-map",
  "version": "1.1.0",
  "license": "MIT",
  "repository": { "type": "git", "url": "git+https://github.com/Axivora-Mind/Warehouse-Map-Provider.git" }
}</code></pre>

<p>\u0DB6\u0DBD\u0DB4\u0DAD\u0DCA\u200D\u0DBB\u0DBA \u0D94\u0DB6\u0DB8 \u0DAD\u0DDD\u0DBB\u0DB1\u0DCA\u0DB1 (\u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0DDA <code>UNLICENSED</code> \u0DBA\u0DBA\u0DD2; \u0D91\u0DB1\u0DB8\u0DCA \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD9\u0D9A\u0DD4\u0DA7 \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DC5 \u0DB1\u0DDC\u0DC4\u0DD0\u0D9A). \u0DBD\u0DDA\u0D9B\u0DB1\u0DBA\u0DDA <code>@axivora-mind/warehouse-map</code> \u0D94\u0DB6\u0DDA \u0DB1\u0DB8\u0DA7 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</p>

<h3><span>\u0DB4\u0DD2\u0DBA\u0DC0\u0DBB 2 - Git \u0DC0\u0DBD\u0DA7 \u0DAF\u0DB8\u0DB1\u0DCA\u0DB1</span></h3>

<p>\u0DB8\u0DD4\u0DBD\u0DD2\u0DB1\u0DCA GitHub (\u0DC4\u0DDD GitLab, Azure DevOps) \u0DC4\u0DD2 \u0DC4\u0DD2\u0DC3\u0DCA repository \u0D91\u0D9A\u0D9A\u0DCA \u0DC3\u0DCF\u0DAF\u0DB1\u0DCA\u0DB1, \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4:</p>
<pre data-lang="term"><code>> cd warehouse-package
> git init
> git add .
> git commit -m "Warehouse map package 1.1.0"
> git branch -M main
> git remote add origin https://github.com/Axivora-Mind/Warehouse-Map-Provider.git
> git push -u origin main
> git tag v1.1.0
> git push origin v1.1.0</code></pre>

<p><code>v1.1.0</code> tag \u0D91\u0D9A \u0DB8\u0DD2\u0DB1\u0DD2\u0DC3\u0DD4\u0DB1\u0DCA\u0DA7 install \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 version \u0D91\u0D9A\u0DBA\u0DD2. <code>node_modules</code> commit \u0DB1\u0DDC\u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. <code>.gitignore</code> \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0D9A\u0DCA \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (package folder \u0D91\u0D9A\u0DDA \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA \u0D87\u0DAD).</p>

<h3><span>\u0DB4\u0DD2\u0DBA\u0DC0\u0DBB 3a - git \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA\u0DB8 \u0D9A\u0DD9\u0DBD\u0DD2\u0DB1\u0DCA install \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 (npm account \u0D91\u0D9A\u0D9A\u0DCA \u0D95\u0DB1 \u0DB1\u0DD0\u0DAD)</span></h3>
<pre data-lang="term"><code># public repository, a tag
> npm install github:Axivora-Mind/Warehouse-Map-Provider#v1.1.0
# or the full address
> npm install git+https://github.com/Axivora-Mind/Warehouse-Map-Provider.git#v1.1.0
# private repository over SSH (needs your SSH key on GitHub)
> npm install git+ssh://git@github.com/Axivora-Mind/Warehouse-Map-Provider.git#v1.1.0</code></pre>

<p>npm \u0D94\u0DB6\u0DDA project \u0D91\u0D9A\u0DDA <code>package.json</code> \u0DC0\u0DD9\u0DAD \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0D9A\u0DCA \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2 (<code>"@axivora-mind/warehouse-map": "github:Axivora-Mind/Warehouse-Map-Provider#v1.1.0"</code>); \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF <code>npm install</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DB8\u0DD4\u0DC5\u0DD4 \u0D9A\u0DAB\u0DCA\u0DA9\u0DCF\u0DBA\u0DB8\u0DA7\u0DB8 \u0D91\u0D9A\u0DB8 version \u0D91\u0D9A \u0DBD\u0DD0\u0DB6\u0DDA. Package \u0D91\u0D9A\u0DA7 build \u0DB4\u0DD2\u0DBA\u0DC0\u0DBB\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD\u0DD2 \u0DB1\u0DD2\u0DC3\u0DCF git \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA install \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 \u0D91\u0DBD\u0DD9\u0DC3\u0DB8 \u0DC0\u0DD0\u0DA9 \u0D9A\u0DBB\u0DBA\u0DD2.</p>

<h3><span>\u0DB4\u0DD2\u0DBA\u0DC0\u0DBB 3b - npm \u0DC0\u0DD9\u0DAD publish \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8</span></h3>
<pre data-lang="term"><code>> npm login
> npm pack --dry-run                       # see the files that will be published (about 30 files)
> npm publish --access public              # first time, for a scoped name (@axivora-mind/...)
+ @axivora-mind/warehouse-map@1.1.0</code></pre>

<ul><li><code>prepublishOnly</code> publish \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 \u0DB4\u0DD9\u0DBB <code>npm run build</code> (validate + bundle) \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2; \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF \u0D9A\u0DD0\u0DA9\u0DD4\u0DAB\u0DD4 data \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0D9A\u0DCA publish \u0D91\u0D9A \u0DB1\u0DC0\u0DAD\u0DCA\u0DC0\u0DBA\u0DD2.</li><li>\u0D94\u0DB6\u0DDA npm account \u0D91\u0D9A\u0DA7 2-factor authentication \u0D87\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA npm \u0D91\u0D9A-\u0DC0\u0DBB\u0D9A\u0DCA \u0D9A\u0DDA\u0DAD\u0DBA \u0D89\u0DBD\u0DCA\u0DBD\u0DBA\u0DD2.</li><li>\u0DC4\u0DD0\u0DB8 publish \u0D91\u0D9A\u0D9A\u0DA7\u0DB8 <b>\u0D85\u0DBD\u0DD4\u0DAD\u0DCA version</b> \u0D91\u0D9A\u0D9A\u0DCA \u0D95\u0DB1: <code>npm version patch</code> (1.1.1), <code>npm version minor</code> (1.2.0) \u0DC4\u0DDD <code>npm version major</code>, \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 <code>git push --follow-tags</code> \u0DC3\u0DC4 <code>npm publish</code>.</li><li>\u0DB4\u0DD4\u0DAF\u0DCA\u0D9C\u0DBD\u0DD2\u0D9A \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA: <code>"publishConfig": { "access": "restricted" }</code> \u0DC3\u0DB8\u0D9F <code>npm publish</code> (\u0D9C\u0DD9\u0DC0\u0DB1 npm plan \u0D91\u0D9A\u0D9A\u0DCA), \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA GitHub Packages \u0DC4\u0DDD Verdaccio \u0DC0\u0DD0\u0DB1\u0DD2 \u0DB4\u0DD4\u0DAF\u0DCA\u0D9C\u0DBD\u0DD2\u0D9A registry \u0D91\u0D9A\u0D9A\u0DCA (<code>npm publish --registry https://your-registry</code>).</li></ul>
<div class="warn"><span><b>\u0DB8\u0DB8 \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA publish \u0DC4\u0DDD push \u0D9A\u0DC5\u0DDA \u0DB1\u0DD0\u0DC4\u0DD0.</b> npm \u0DC0\u0DD9\u0DAD publish \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 \u0DC3\u0DC4 git \u0DC0\u0DD9\u0DAD push \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 \u0D94\u0DB6\u0DDA account \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0D9A\u0DBB\u0DB1 \u0DB4\u0DCA\u200D\u0DBB\u0DC3\u0DD2\u0DAF\u0DCA\u0DB0 \u0D9A\u0DCA\u200D\u0DBB\u0DD2\u0DBA\u0DCF \u0DB1\u0DD2\u0DC3\u0DCF \u0D91\u0DB8 \u0DC0\u0DD2\u0DB0\u0DCF\u0DB1 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DCA\u0DAD\u0DDA \u0D94\u0DB6\u0DBA\u0DD2.</span></div>

<h3><span>\u0DB4\u0DD2\u0DBA\u0DC0\u0DBB 4 - \u0D94\u0DB6\u0DDA React project \u0D91\u0D9A\u0DDA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA</span></h3>
<pre data-lang="term"><code># inside your React project
> npm install @axivora-mind/warehouse-map
# start the live / demo server in a second terminal (it ships inside the package)
> npx warehouse-map-server 5173
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<pre data-lang="js" data-file="src/App.tsx"><code>import { useState } from 'react';
import { WarehouseView } from '@axivora-mind/warehouse-map/react';

export default function App() {
  const [theme, setTheme] = useState&lt;'light' | 'dark'&gt;('light');
  const [bay, setBay] = useState('-');

  return (
    &lt;div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}&gt;
      &lt;div style={{ padding: 8 }}&gt;
        Bay: {bay}
        &lt;button onClick={() =&gt; setTheme(theme === 'dark' ? 'light' : 'dark')}&gt;Theme&lt;/button&gt;
      &lt;/div&gt;
      &lt;WarehouseView
        style={{ flex: 1 }}
        baseUrl="http://127.0.0.1:5173"       // your server (the one from npx warehouse-map-server)
        warehouse="W1"
        theme={theme}
        show={{ legend: false, themeButton: false }}   // hide what you do not need
        onBayClick={b =&gt; setBay(b.code)}
      /&gt;
    &lt;/div&gt;
  );
}</code></pre>

<p>Props: <code>baseUrl</code>, <code>warehouse</code>, <code>theme</code>, <code>colorMode</code>, <code>entities</code>, <code>show</code>, <code>options</code> (\u0D95\u0DB1\u0DD1\u0DB8 mount option \u0D91\u0D9A\u0D9A\u0DCA), <code>className</code>, <code>style</code>, \u0DC3\u0DC4 callbacks <code>onReady(map)</code>, <code>onBayClick</code>, <code>onWarehouseChange</code>, <code>onThemeChange</code>, <code>onLive(snapshot)</code>, <code>onError</code>. <code>theme</code>, <code>show</code>, <code>colorMode</code>, <code>entities</code> \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DD9\u0DB1\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB1\u0DD0\u0DC0\u0DAD load \u0DB1\u0DDC\u0DC0\u0DD3 \u0DBA\u0DCF\u0DC0\u0DAD\u0DCA\u0D9A\u0DCF\u0DBD\u0DD3\u0DB1 \u0DC0\u0DDA; <code>baseUrl</code> \u0DC4\u0DDD <code>warehouse</code> \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DD9\u0DB1\u0DCA \u0DB1\u0DD0\u0DC0\u0DAD mount \u0DC0\u0DDA. Component \u0D91\u0D9A\u0DA7 \u0D8B\u0DC3\u0D9A\u0DCA \u0D87\u0DAD\u0DD2 parent \u0D91\u0D9A\u0D9A\u0DCA \u0D95\u0DB1.</p>

<ul><li><b>Next.js / SSR:</b> server \u0D91\u0D9A\u0DDA import \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 \u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DD2\u0DAD\u0DBA\u0DD2 (browser \u0D91\u0D9A\u0DDA mount \u0DC0\u0DB1 \u0DAD\u0DD9\u0D9A\u0DCA \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0DB1\u0DDC\u0D9A\u0DBB\u0DBA\u0DD2). App Router \u0DC4\u0DD2 <code>WarehouseView</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1 \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0DDA \u0D89\u0DC4\u0DC5 <code>'use client'</code> \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</li><li><b>TypeScript:</b> types \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA, \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA install \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 \u0DB1\u0DD0\u0DAD. <code>show</code> \u0DC4\u0DD2 \u0DC0\u0DD0\u0DBB\u0DAF\u0DD2 variable \u0DB1\u0DB8\u0D9A\u0DCA compile \u0DAF\u0DDD\u0DC2\u0DBA\u0D9A\u0DD2.</li><li><b>\u0D94\u0DB6\u0DDA\u0DB8 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD:</b> \u0D94\u0DB6\u0DDA backend \u0D91\u0D9A <code>POST /api/live</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA server \u0D91\u0D9A\u0DA7 \u0DBA\u0DC0\u0DBA\u0DD2 ("What data to pass (2)" \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1). React app \u0D91\u0D9A \u0D92\u0DC0\u0DCF \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DD3\u0DB8 \u0DB4\u0DB8\u0DAB\u0DD2.</li></ul>

<h3><span>\u0DB4\u0DD2\u0DBA\u0DC0\u0DBB 3c - GitHub \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC3\u0DCA\u0DC0\u0DBA\u0D82\u0D9A\u0DCA\u200D\u0DBB\u0DD3\u0DBA\u0DC0 publish \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 (\u0DB1\u0DD2\u0DBB\u0DCA\u0DAF\u0DDA\u0DC1\u0DD2\u0DAD\u0DBA\u0DD2)</span></h3>

<p>\u0D94\u0DB6\u0DB8 <code>npm publish</code> \u0DA7\u0DBA\u0DD2\u0DB4\u0DCA \u0DB1\u0DDC\u0D9A\u0DBB, version tag \u0D91\u0D9A\u0D9A\u0DCA push \u0D9A\u0DBB\u0DB1 \u0DC4\u0DD0\u0DB8 \u0DC0\u0DCF\u0DBB\u0DBA\u0D9A\u0DB8 GitHub \u0DA7 \u0D91\u0DBA \u0D9A\u0DBB\u0DC0\u0DB1\u0DCA\u0DB1. <code>.github/workflows/publish.yml</code> \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA package \u0D91\u0D9A\u0DDA \u0D87\u0DAD: \u0D91\u0DBA \u0DAF\u0DAD\u0DCA\u0DAD \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF\u0DC0 \u0DC3\u0DC4 tests \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA publish \u0D9A\u0DBB\u0DBA\u0DD2.</p>
<pre data-lang="bash"><code># one time
#  1. npmjs.com -> your picture -> Access Tokens -> Generate New Token -> "Automation"  (copy it)
#  2. GitHub repo -> Settings -> Secrets and variables -> Actions -> New secret -> name NPM_TOKEN, value = the token

# every release
npm version patch                      # 1.1.0 -> 1.1.1  (minor = new feature, major = breaking change); this also makes the git tag
git push origin main --follow-tags     # the tag v1.1.1 starts the workflow; watch it in the Actions tab</code></pre>
<h3><span>\u0DB4\u0DD2\u0DBA\u0DC0\u0DBB 5 - Server \u0D91\u0D9A deploy \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 (\u0D94\u0DB6\u0DDA apps \u0DC0\u0DBD\u0DA7 \u0DC5\u0D9F\u0DCF \u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2 \u0DC0\u0DB1 \u0DBD\u0DD9\u0DC3)</span></h3>

<p>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 browser library \u0D91\u0D9A\u0D9A\u0DCA \u0DC0\u0DD4\u0DC0\u0DAD\u0DCA \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD \u0D91\u0DB1\u0DCA\u0DB1\u0DDA package server \u0D91\u0D9A\u0DD9\u0DB1\u0DCA (<code>npm start</code>) \u0DC4\u0DDD \u0D94\u0DB6\u0DDA\u0DB8 backend \u0D91\u0D9A\u0DD9\u0DB1\u0DD2. \u0DC3\u0DD0\u0DB6\u0DD1 \u0DBD\u0DD9\u0DC3 \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 server \u0D91\u0D9A \u0DC3\u0DD0\u0DB8\u0DC0\u0DD2\u0DA7\u0DB8 on \u0DAD\u0DB6\u0DB1 \u0DBA\u0DB1\u0DCA\u0DAD\u0DCA\u200D\u0DBB\u0DBA\u0D9A \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB, API key \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB, https \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3 \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1.</p>
<div class="tabs">
<div class="tablist"><button type="button">Docker</button><button type="button">Windows / Linux / macOS</button><button type="button">nginx + https</button></div>
<div class="tabpanel"><pre data-lang="bash"><code>docker build -t warehouse-map .
docker run -d --name warehouse-map -p 5173:5173 -e API_KEY=change-me -e MODE=external -e CORS_ORIGIN=https://app.example.com -v wm-data:/data --restart unless-stopped warehouse-map

# or with the compose file in the package (put API_KEY=... in a .env file next to it)
docker compose up -d
docker compose logs -f</code></pre></div>
<div class="tabpanel"><pre data-lang="bash"><code># Node.js 18 or newer must be installed
npm install @axivora-mind/warehouse-map
HOST=0.0.0.0 API_KEY=change-me MODE=external STATE_FILE=state/state.json npx warehouse-map-server 5173   # Linux / macOS

# keep it running after you close the window (any OS)
npm install -g pm2
pm2 start "npx warehouse-map-server 5173" --name warehouse-map
pm2 save &amp;&amp; pm2 startup                      # starts again after a reboot

# Windows (PowerShell):  $env:HOST="0.0.0.0"; $env:API_KEY="change-me"; npx warehouse-map-server 5173</code></pre></div>
<div class="tabpanel"><pre data-lang="nginx"><code>server {
  listen 443 ssl http2;
  server_name map.example.com;
  ssl_certificate     /etc/letsencrypt/live/map.example.com/fullchain.pem;     # sudo certbot --nginx -d map.example.com
  ssl_certificate_key /etc/letsencrypt/live/map.example.com/privkey.pem;
  location / {
    proxy_pass http://127.0.0.1:5173;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header Connection "";          # keeps the live stream (/api/stream) open
    proxy_buffering off;
    proxy_read_timeout 1h;
  }
}</code></pre></div>
</div>
<table><tr><th><span>Live \u0DBA\u0DCF\u0DB8\u0DA7 \u0DB4\u0DD9\u0DBB</span></th><th><span>\u0D87\u0DBA\u0DD2</span></th></tr>
<tr><td><code>API_KEY</code></td><td><span>Writes (<code>POST</code>) \u0DC0\u0DBD\u0DA7 header <code>X-API-Key</code> \u0DC4\u0DD2 key \u0D91\u0D9A \u0D95\u0DB1. Reads \u0DAF \u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 <code>PROTECT_READS=1</code> \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. Browser \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0D9A public \u0D9A\u0DDA\u0DAD\u0DBA\u0DDA key \u0D91\u0D9A \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD2\u0DA7\u0D9A \u0DB1\u0DDC\u0DAD\u0DB6\u0DB1\u0DCA\u0DB1: \u0D94\u0DB6\u0DDA\u0DB8 backend \u0D91\u0D9A\u0DD9\u0DB1\u0DCA package server \u0D91\u0D9A \u0D85\u0DB8\u0DAD\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>CORS_ORIGIN</code></td><td><span>\u0D91\u0DBA <code>*</code> \u0DB1\u0DDC\u0DC0 \u0D94\u0DB6\u0DDA \u0D85\u0DA9\u0DC0\u0DD2\u0DBA (<code>https://app.example.com</code>) \u0DBD\u0DD9\u0DC3 \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>MODE=external</code></td><td><span>Demo \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA off \u0D9A\u0DBB\u0DBA\u0DD2: \u0D94\u0DB6\u0DDA\u0DB8 \u0DAF\u0DAD\u0DCA\u0DAD \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DB4\u0DD9\u0DB1\u0DDA.</span></td></tr>
<tr><td><code>STATE_FILE</code></td><td><span>Restart \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DB4\u0DC3\u0DD4 stock \u0DC3\u0DC4 gates \u0DAD\u0DB6\u0DCF \u0D9C\u0DB1\u0DD3 (Docker \u0DC4\u0DD2 volume \u0D91\u0D9A\u0D9A <code>/data/state.json</code>).</span></td></tr>
<tr><td><code>GET /api/health</code></td><td><span>Uptime checks \u0DC3\u0DC4 load balancer \u0DC3\u0DB3\u0DC4\u0DCF \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr></table>
<h3><span>\u0DBA\u0DB8\u0D9A\u0DCA \u0DC0\u0DD0\u0DBB\u0DAF\u0DD4\u0DAB\u0DDC\u0DAD\u0DCA</span></h3>
<table><tr><th><span>\u0DB4\u0DAB\u0DD2\u0DC0\u0DD2\u0DA9\u0DBA</span></th><th><span>\u0DC0\u0DD2\u0DC3\u0DB3\u0DD4\u0DB8</span></th></tr>
<tr><td><code>403 Forbidden ... You do not have permission to publish</code></td><td><span>\u0DB1\u0DB8 \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0D85\u0DBA\u0DD9\u0D9A\u0DD4\u0D9C\u0DDA. \u0D94\u0DB6\u0DDA\u0DB8 scope \u0D91\u0D9A\u0D9A\u0DCA: <code>@axivora-mind/warehouse-map</code> \u0DC3\u0DC4 <code>--access public</code>.</span></td></tr>
<tr><td><code>You cannot publish over the previously published versions</code></td><td><span>\u0D91\u0DB8 version \u0D85\u0D82\u0D9A\u0DBA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0DC0\u0DD3 \u0D87\u0DAD. \u0DB4\u0DC5\u0DB8\u0DD4\u0DC0 <code>npm version patch</code> \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>EOTP</code></td><td><span>Two-factor on \u0D87\u0DAD: <code>--otp=123456</code> (\u0D94\u0DB6\u0DDA authenticator app \u0D9A\u0DDA\u0DAD\u0DBA) \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0DC4\u0DDD Automation token \u0D91\u0D9A\u0D9A\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>ERR_CONNECTION_REFUSED</code> <span>\u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DDA</span></td><td><span>Server \u0D91\u0D9A \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DB1\u0DDC\u0DC0\u0DDA \u0DC4\u0DDD <code>baseUrl</code> \u0DC0\u0DD0\u0DBB\u0DAF\u0DD2\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>blocked by CORS policy</code></td><td><span><code>CORS_ORIGIN</code> \u0D94\u0DB6\u0DDA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DDA \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA\u0DA7 \u0DC3\u0D9A\u0DC3\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>401 Unauthorized</code></td><td><span><code>X-API-Key</code> \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1 (Picked \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8 \u0DC3\u0DB3\u0DC4\u0DCF map \u0D91\u0D9A\u0DA7 <code>apiKey</code> \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1).</span></td></tr></table>
<h3><span>Publish \u0DB1\u0DDC\u0D9A\u0DBB \u0DAF\u0DDA\u0DC1\u0DD3\u0DBA\u0DC0 \u0DC3\u0D82\u0DC0\u0DBB\u0DCA\u0DB0\u0DB1\u0DBA</span></h3>
<pre data-lang="term"><code># install from the folder (a copy)
> npm install ../warehouse-package
# or link it, so edits show up at once
> cd ../warehouse-package &amp;&amp; npm link
> cd ../my-react-app &amp;&amp; npm link @axivora-mind/warehouse-map</code></pre>
`}},examples:{id:"examples",cat:"integrate",title:{en:"Runnable examples (tested)",si:"\u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB (\u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5)"},html:{en:`

<p>The folder <code>examples/</code> holds two complete backends. Each gives the map its three endpoints from the package's data files and moves three forklifts, so you can see Option B working before you connect your own database. Both were run here and loaded into the real map (125 bays coloured, three markers moving, "Live").</p>

<div class="tabs">
<div class="tablist"><button type="button">Python (FastAPI)</button><button type="button">C# (ASP.NET Core)</button></div>
<div class="tabpanel">
<pre data-lang="term"><code>> cd examples/python-fastapi
> pip install fastapi uvicorn requests
> python -m uvicorn main:app --port 3000
INFO:     Uvicorn running on http://127.0.0.1:3000 (Press CTRL+C to quit)
# the map, reading everything from this backend:
#   http://127.0.0.1:5173/?server=http://127.0.0.1:3000&amp;warehouse=W2
# push positions to the package server instead (Option A):
> python push_live.py http://127.0.0.1:5173</code></pre>
<p><code>main.py</code> shows how to build the layout, the per-bay <b>fill</b> (8 bins per bay) and the <b>snapshot</b>; <code>push_live.py</code> shows <code>POST /api/live</code> with <code>requests</code> (and where to put the <code>X-Api-Key</code>).</p>

</div>
<div class="tabpanel">
<pre data-lang="term"><code>> cd examples/csharp-minimal-api
> dotnet run --urls http://127.0.0.1:3100
# the map, reading everything from this backend:
#   http://127.0.0.1:5173/?server=http://127.0.0.1:3100&amp;warehouse=W2
# push positions to the package server instead (Option A, the WarehousePusher service):
> $env:Warehouse__PushTo = "http://127.0.0.1:5173"; dotnet run --urls http://127.0.0.1:3100</code></pre>
<p>The project targets <code>net10.0</code>: edit <code>WarehouseApi.csproj</code> to the .NET you have (8.0 or newer). <code>Program.cs</code> builds layout, fill and snapshot with <code>System.Text.Json</code>; <code>WarehousePusher.cs</code> is the hosted service from the ASP.NET Core guide.</p>

</div>
</div>
`,si:`


<p><code>examples/</code> folder \u0D91\u0D9A\u0DDA \u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB backends \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA \u0D87\u0DAD. \u0DC4\u0DD0\u0DB8 \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 package \u0D91\u0D9A\u0DDA data \u0D9C\u0DDC\u0DB1\u0DD4 \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DA7 endpoints \u0DAD\u0DD4\u0DB1 \u0DAF\u0DD3 forklifts \u0DAD\u0DD4\u0DB1\u0D9A\u0DCA \u0DA0\u0DBD\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2; \u0D94\u0DB6\u0DDA\u0DB8 database \u0D91\u0D9A\u0D9A\u0DCA \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0 \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 \u0DB4\u0DD9\u0DBB \u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B \u0DC0\u0DD0\u0DA9 \u0D9A\u0DBB\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA \u0DB6\u0DD0\u0DBD\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A. \u0DAF\u0DD9\u0D9A\u0DB8 \u0DB8\u0DD9\u0DC4\u0DD2 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB \u0DC3\u0DD0\u0DB6\u0DD1 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DA7 load \u0D9A\u0DBB \u0DB6\u0DD0\u0DBD\u0DD4\u0DC0\u0DCF (bays 125\u0D9A\u0DCA \u0DB4\u0DCF\u0DA7 \u0DC0\u0DD3\u0DB8, markers \u0DAD\u0DD4\u0DB1\u0D9A\u0DCA \u0DA0\u0DBD\u0DB1\u0DBA \u0DC0\u0DD3\u0DB8, "Live").</p>
<div class="tabs">
<div class="tablist"><button type="button">Python (FastAPI)</button><button type="button">C# (ASP.NET Core)</button></div>
<div class="tabpanel">
<pre data-lang="term"><code>> cd examples/python-fastapi
> pip install fastapi uvicorn requests
> python -m uvicorn main:app --port 3000
INFO:     Uvicorn running on http://127.0.0.1:3000 (Press CTRL+C to quit)
# the map, reading everything from this backend:
#   http://127.0.0.1:5173/?server=http://127.0.0.1:3000&amp;warehouse=W2
# push positions to the package server instead (Option A):
> python push_live.py http://127.0.0.1:5173</code></pre>

<p><code>main.py</code> layout, bay \u0D91\u0D9A\u0D9A\u0DA7 <b>fill</b> (bay \u0D91\u0D9A\u0D9A\u0DA7 bins 8) \u0DC3\u0DC4 <b>snapshot</b> \u0DC3\u0DCF\u0DAF\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2; <code>push_live.py</code> <code>requests</code> \u0DC3\u0DB8\u0D9F <code>POST /api/live</code> (\u0DC3\u0DC4 <code>X-Api-Key</code> \u0DAF\u0DD0\u0DB8\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4 \u0DAD\u0DD0\u0DB1) \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2.</p>
</div>
<div class="tabpanel">
<pre data-lang="term"><code>> cd examples/csharp-minimal-api
> dotnet run --urls http://127.0.0.1:3100
# the map, reading everything from this backend:
#   http://127.0.0.1:5173/?server=http://127.0.0.1:3100&amp;warehouse=W2
# push positions to the package server instead (Option A, the WarehousePusher service):
> $env:Warehouse__PushTo = "http://127.0.0.1:5173"; dotnet run --urls http://127.0.0.1:3100</code></pre>

<p>Project \u0D91\u0D9A <code>net10.0</code> \u0D89\u0DBD\u0D9A\u0DCA\u0D9A \u0D9A\u0DBB\u0DBA\u0DD2: \u0D94\u0DB6 \u0DC3\u0DAD\u0DD4 .NET \u0D91\u0D9A\u0DA7 (8.0 \u0DC4\u0DDD \u0D8A\u0DA7 \u0DC0\u0DD0\u0DA9\u0DD2) <code>WarehouseApi.csproj</code> \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. <code>Program.cs</code> <code>System.Text.Json</code> \u0DC3\u0DB8\u0D9F layout, fill, snapshot \u0DC3\u0DCF\u0DAF\u0DBA\u0DD2; <code>WarehousePusher.cs</code> ASP.NET Core \u0DB8\u0DCF\u0DBB\u0DCA\u0D9C\u0DDD\u0DB4\u0DAF\u0DDA\u0DC1\u0DBA\u0DDA hosted service \u0D91\u0D9A\u0DBA\u0DD2.</p>
</div>
</div>
`}},embed:{id:"embed",cat:"features",title:{en:"Library: options, methods and events",si:"Library: options, methods \u0DC3\u0DC4 events"},html:{en:`

<pre data-lang="html" data-file="index.html"><code>&lt;div id="map" style="height:100vh"&gt;&lt;/div&gt;
&lt;script src="src/icons.js"&gt;&lt;/script&gt;
&lt;script src="src/warehouse-map.js"&gt;&lt;/script&gt;
&lt;script&gt;
  WarehouseMap.mount(document.getElementById('map'), {
    baseUrl: 'http://127.0.0.1:5173',   // server that provides /api/*  ('' = same origin)
    warehouse: 'W1',
    theme: 'light',                     // 'light' | 'dark' | 'auto'
    show: { legend: false, pills: false, tipMovements: false }
  }).then(map =&gt; {
    map.on('bayclick', b =&gt; console.log(b.code));
    map.setShow({ gates: true });       // change at run time
  });
&lt;/script&gt;</code></pre>
<p>Without a server, give the map your own data: <code>new WarehouseMap(el, { data: { warehouses, rackTypes, items }, live: false })</code>, then call <code>map.update(snapshot)</code> to move things and <code>map.setFill(fillByBay)</code> to colour bays.</p>

<h3><span>Mount options</span></h3>
<div class="scroll"><table><tr><th><span>Option</span></th><th><span>Default</span></th><th><span>Meaning</span></th></tr>
<tr><td><code>baseUrl</code></td><td><code>''</code></td><td><span>Server that serves <code>/api/*</code>.</span></td></tr>
<tr><td><code>warehouse</code></td><td><span>first</span></td><td><span>Warehouse code to open (W1, W2, W3).</span></td></tr>
<tr><td><code>show</code></td><td><code>{}</code></td><td><span>Show/hide variables (<a href="#/features/show">Show / hide variables</a>).</span></td></tr>
<tr><td><code>colorMode</code></td><td><code>'type'</code></td><td><span><code>'type'</code> colours racks by design, <code>'stock'</code> colours bays by stock level.</span></td></tr>
<tr><td><code>theme</code></td><td><code>'light'</code></td><td><span><code>'light'</code>, <code>'dark'</code> or <code>'auto'</code> (system). The toggle button remembers the last choice.</span></td></tr>
<tr><td><code>rememberTheme</code></td><td><code>true</code></td><td><span>Save the theme in <code>localStorage</code> (key <code>wm-theme</code>).</span></td></tr>
<tr><td><code>entities</code></td><td><code>'both'</code></td><td><span><code>'both'</code> shows everything that arrives; <code>'auto'</code> shows forklifts/robots, and employees only when no vehicle data arrives.</span></td></tr>
<tr><td><code>stroke</code></td><td><code>{outline:1, lane:1, bay:1, grid:.5, hit:2}</code></td><td><span>Line widths in screen pixels (stay the same when you zoom).</span></td></tr>
<tr><td><code>font</code>, <code>loadFont</code></td><td><span>Google Sans stack, <code>true</code></span></td><td><span>Own font stack; <code>loadFont:false</code> stops the Google Fonts request (offline use).</span></td></tr>
<tr><td><code>tooltip(info, html)</code></td><td>-</td><td><span>Custom tooltip renderer; return your own HTML.</span></td></tr>
<tr><td><code>leftHand</code>, <code>laneOffset</code></td><td><span>from server</span></td><td><span>Override the traffic side (1 / 0) and the distance of the roads from the aisle centre (m).</span></td></tr>
<tr><td><code>live</code></td><td><code>true</code></td><td><span><code>false</code> = no stream; you call <code>map.update()</code> yourself.</span></td></tr>
<tr><td><code>data</code></td><td>-</td><td><span>Your own <code>{warehouses, rackTypes, items}</code> instead of loading from the server.</span></td></tr></table></div>
<h3><span>Methods and events</span></h3>
<table><tr><th>API</th><th><span>Meaning</span></th></tr>
<tr><td><code>map.setShow({...})</code> / <code>map.getShow()</code></td><td><span>Change or read the show/hide variables.</span></td></tr>
<tr><td><code>map.setTheme('dark'|'light'|'auto')</code> / <code>getTheme()</code></td><td><span>Colour theme.</span></td></tr>
<tr><td><code>map.setColorMode('stock'|'type')</code></td><td><span>Colour bays by stock level or racks by design.</span></td></tr>
<tr><td><code>map.setEntityMode('both'|'auto')</code></td><td><span>Which live markers are shown.</span></td></tr>
<tr><td><code>map.setStroke({lane:2})</code></td><td><span>Line widths.</span></td></tr>
<tr><td><code>map.setWarehouse('W2')</code></td><td><span>Switch warehouse.</span></td></tr>
<tr><td><code>map.update(snapshot)</code>, <code>map.setFill(fill)</code></td><td><span>Feed live data / stock colours yourself.</span></td></tr>
<tr><td><code>map.highlight(['W1-R01-BY001'])</code>, <code>map.focusAt(x, y, widthM)</code>, <code>map.fit()</code></td><td><span>Highlight bays, fly to a point (metres), fit the warehouse on screen.</span></td></tr>
<tr><td><code>map.on('bayclick' | 'warehouse' | 'live' | 'theme', fn)</code></td><td><span>Events: a bay was clicked, warehouse changed, a live snapshot arrived, theme changed.</span></td></tr></table>
<h3><span>Map page URL options</span></h3>
<p><code>?warehouse=W2</code> &nbsp; <code>?theme=dark</code> &nbsp; <code>?color=stock</code> &nbsp; <code>?hide=legend,pills</code> &nbsp; <code>?show=gates</code> &nbsp; <code>?server=http://host:5173</code></p>
`,si:`

<pre data-lang="html" data-file="index.html"><code>&lt;div id="map" style="height:100vh"&gt;&lt;/div&gt;
&lt;script src="src/icons.js"&gt;&lt;/script&gt;
&lt;script src="src/warehouse-map.js"&gt;&lt;/script&gt;
&lt;script&gt;
  WarehouseMap.mount(document.getElementById('map'), {
    baseUrl: 'http://127.0.0.1:5173',   // server that provides /api/*  ('' = same origin)
    warehouse: 'W1',
    theme: 'light',                     // 'light' | 'dark' | 'auto'
    show: { legend: false, pills: false, tipMovements: false }
  }).then(map =&gt; {
    map.on('bayclick', b =&gt; console.log(b.code));
    map.setShow({ gates: true });       // change at run time
  });
&lt;/script&gt;</code></pre>

<p>Server \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0, \u0D94\u0DB6\u0DDA\u0DB8 \u0DAF\u0DAD\u0DCA\u0DAD \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1: <code>new WarehouseMap(el, { data: { warehouses, rackTypes, items }, live: false })</code>. \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0DAF\u0DDA\u0DC0\u0DBD\u0DCA \u0DA0\u0DBD\u0DB1\u0DBA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 <code>map.update(snapshot)</code> \u0DC3\u0DC4 bay \u0DB4\u0DCF\u0DA7 \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 <code>map.setFill(fillByBay)</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</p>
<h3><span>Mount options</span></h3>
<div class="scroll"><table><tr><th><span>Option</span></th><th><span>\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA</span></th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>baseUrl</code></td><td><code>''</code></td><td><span><code>/api/*</code> \u0DC3\u0DB4\u0DBA\u0DB1 server \u0D91\u0D9A.</span></td></tr>
<tr><td><code>warehouse</code></td><td><span>\u0DB4\u0DC5\u0DB8\u0DD4\u0DC0\u0DD0\u0DB1\u0DCA\u0DB1</span></td><td><span>\u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 \u0D9C\u0DB6\u0DA9\u0DCF \u0D9A\u0DDA\u0DAD\u0DBA (W1, W2, W3).</span></td></tr>
<tr><td><code>show</code></td><td><code>{}</code></td><td><span>Show/hide variables (<a href="#/features/show">Show / hide variables</a>).</span></td></tr>
<tr><td><code>colorMode</code></td><td><code>'type'</code></td><td><span><code>'type'</code> = rack \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA \u0D85\u0DB1\u0DD4\u0DC0, <code>'stock'</code> = \u0DAD\u0DDC\u0D9C \u0DB8\u0DA7\u0DCA\u0DA7\u0DB8 \u0D85\u0DB1\u0DD4\u0DC0 \u0DB4\u0DCF\u0DA7.</span></td></tr>
<tr><td><code>theme</code></td><td><code>'light'</code></td><td><span><code>'light'</code>, <code>'dark'</code> \u0DC4\u0DDD <code>'auto'</code> (\u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA). Toggle \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8 \u0D85\u0DC0\u0DC3\u0DB1\u0DCA \u0DAD\u0DDA\u0DBB\u0DD3\u0DB8 \u0DB8\u0DAD\u0D9A \u0DAD\u0DB6\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>rememberTheme</code></td><td><code>true</code></td><td><span>Theme \u0D91\u0D9A <code>localStorage</code> \u0DC4\u0DD2 (key <code>wm-theme</code>) \u0DC3\u0DD4\u0DBB\u0D9A\u0DD3.</span></td></tr>
<tr><td><code>entities</code></td><td><code>'both'</code></td><td><span><code>'both'</code> = \u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DD9\u0DB1 \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD; <code>'auto'</code> = forklifts/robots, vehicle \u0DAF\u0DAD\u0DCA\u0DAD \u0DB1\u0DD0\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA.</span></td></tr>
<tr><td><code>stroke</code></td><td><code>{outline:1, lane:1, bay:1, grid:.5, hit:2}</code></td><td><span>\u0DBB\u0DDA\u0D9B\u0DCF \u0D9D\u0DB1\u0D9A\u0DB8 pixel \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA (zoom \u0D9A\u0DC5\u0DAD\u0DCA \u0D91\u0DBD\u0DD9\u0DC3\u0DB8).</span></td></tr>
<tr><td><code>font</code>, <code>loadFont</code></td><td><span>Google Sans stack, <code>true</code></span></td><td><span>\u0D94\u0DB6\u0DDA\u0DB8 font \u0D91\u0D9A\u0D9A\u0DCA; <code>loadFont:false</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA Google Fonts request \u0D91\u0D9A \u0DB1\u0DC0\u0DAD\u0DCA\u0DC0\u0DBA\u0DD2 (offline).</span></td></tr>
<tr><td><code>tooltip(info, html)</code></td><td>-</td><td><span>Custom tooltip renderer; \u0D94\u0DB6\u0DDA\u0DB8 HTML \u0D86\u0DB4\u0DC3\u0DD4 \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>leftHand</code>, <code>laneOffset</code></td><td><span>server \u0D91\u0D9A\u0DD9\u0DB1\u0DCA</span></td><td><span>\u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD (1 / 0) \u0DC3\u0DC4 aisle \u0DB8\u0DD0\u0DAF\u0DD2\u0DB1\u0DCA \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DAF\u0DD4\u0DBB (m) override \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>live</code></td><td><code>true</code></td><td><span><code>false</code> = stream \u0DB1\u0DD0\u0DAD; \u0D94\u0DB6 <code>map.update()</code> \u0D9A\u0DD0\u0DB3\u0DC0\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>data</code></td><td>-</td><td><span>Server \u0D91\u0D9A\u0DD9\u0DB1\u0DCA load \u0D9A\u0DBB\u0DB1\u0DC0\u0DCF \u0DC0\u0DD9\u0DB1\u0DD4\u0DC0\u0DA7 \u0D94\u0DB6\u0DDA\u0DB8 <code>{warehouses, rackTypes, items}</code>.</span></td></tr></table></div>
<h3><span>Methods \u0DC3\u0DC4 events</span></h3>
<table><tr><th>API</th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>map.setShow({...})</code> / <code>map.getShow()</code></td><td><span>Show/hide variables \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2 / \u0D9A\u0DD2\u0DBA\u0DC0\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>map.setTheme('dark'|'light'|'auto')</code> / <code>getTheme()</code></td><td><span>\u0DC0\u0DBB\u0DCA\u0DAB theme \u0D91\u0D9A.</span></td></tr>
<tr><td><code>map.setColorMode('stock'|'type')</code></td><td><span>Bay \u0DAD\u0DDC\u0D9C \u0DB8\u0DA7\u0DCA\u0DA7\u0DB8 \u0D85\u0DB1\u0DD4\u0DC0 \u0DC4\u0DDD rack \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA \u0D85\u0DB1\u0DD4\u0DC0 \u0DB4\u0DCF\u0DA7 \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>map.setEntityMode('both'|'auto')</code></td><td><span>\u0D9A\u0DD4\u0DB8\u0DB1 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 marker \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4\u0DAF.</span></td></tr>
<tr><td><code>map.setStroke({lane:2})</code></td><td><span>\u0DBB\u0DDA\u0D9B\u0DCF \u0D9D\u0DB1\u0D9A\u0DB8.</span></td></tr>
<tr><td><code>map.setWarehouse('W2')</code></td><td><span>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>map.update(snapshot)</code>, <code>map.setFill(fill)</code></td><td><span>\u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD / \u0DAD\u0DDC\u0D9C \u0DB4\u0DCF\u0DA7 \u0D94\u0DB6\u0DB8 \u0DBD\u0DB6\u0DCF \u0DAF\u0DD9\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>map.highlight(['W1-R01-BY001'])</code>, <code>map.focusAt(x, y, widthM)</code>, <code>map.fit()</code></td><td><span>Bay highlight \u0D9A\u0DBB\u0DBA\u0DD2, \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA\u0DBA\u0D9A\u0DA7 (\u0DB8\u0DD3\u0DA7\u0DBB\u0DCA) \u0DBA\u0DBA\u0DD2, \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 \u0DAD\u0DD2\u0DBB\u0DBA\u0DA7 \u0D9C\u0DD0\u0DBD\u0DB4\u0DD9\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>map.on('bayclick' | 'warehouse' | 'live' | 'theme', fn)</code></td><td><span>Events: bay \u0D91\u0D9A\u0D9A\u0DCA click \u0D9A\u0DC5\u0DCF, \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 \u0DB8\u0DCF\u0DBB\u0DD4 \u0DC0\u0DD4\u0DAB\u0DCF, \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 snapshot \u0D91\u0D9A\u0D9A\u0DCA \u0D86\u0DC0\u0DCF, theme \u0DB8\u0DCF\u0DBB\u0DD4 \u0DC0\u0DD4\u0DAB\u0DCF.</span></td></tr></table>
<h3><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DDA URL options</span></h3>
<p><code>?warehouse=W2</code> &nbsp; <code>?theme=dark</code> &nbsp; <code>?color=stock</code> &nbsp; <code>?hide=legend,pills</code> &nbsp; <code>?show=gates</code> &nbsp; <code>?server=http://host:5173</code></p>
`}},show:{id:"show",cat:"features",title:{en:"Show / hide variables",si:"Show / hide variables"},html:{en:`

<p>Each variable is <code>true</code> (show) or <code>false</code> (hide). All are <code>true</code> by default, except <code>driveStats</code>. Set them in <code>show</code> or with <code>map.setShow()</code>; the admin console lists them as checkboxes.</p>

<table><tr><th><span>Group</span></th><th><span>Variables</span></th></tr>
<tr><td><span>Header</span></td><td><code>header</code> <code>title</code> <code>warehouseSelect</code> <code>floor</code> <code>pills</code> <code>workersPill</code> <code>vehiclesPill</code> <code>alertsPill</code> <code>liveBadge</code></td></tr>
<tr><td><span>Controls</span></td><td><code>legend</code> <code>scaleBar</code> <code>layerButtons</code> <code>zoomButtons</code> <code>themeButton</code></td></tr>
<tr><td><span>Map</span></td><td><code>zones</code> <code>aisles</code> <code>gates</code> <code>gateBadges</code> <code>rackLabels</code> <code>stations</code> <code>parking</code> <code>cartStands</code> <code>restRooms</code> <code>packStations</code> <code>grid</code></td></tr>
<tr><td><span>Drive and cards</span></td><td><code>routeLine</code> <code>navCard</code> <code>driveCards</code> <code>driveStats</code> (off) <code>pickCard</code> <code>trafficWarning</code> <code>badges</code> <code>batchNumbers</code> <code>employeeCard</code> <code>voiceButton</code> <code>tipNextPick</code></td></tr>
<tr><td><span>Live</span></td><td><code>chargers</code> <code>driverNames</code> <code>vehicles</code> <code>workers</code> <code>carts</code> <code>loadLabels</code> <code>alertBadges</code> <code>picks</code></td></tr>
<tr><td><span>Tooltip</span></td><td><code>tooltip</code> <code>tipCapacity</code> <code>tipBinGrid</code> <code>tipMovements</code> <code>tipItems</code> <code>tipGates</code> <code>tipVehicles</code></td></tr></table>
<h3><span>Navigation features: what is on, and how to switch it</span></h3>
<div class="scroll"><table><tr><th><span>Feature</span></th><th><span>Default</span></th><th><span>Switch it with</span></th></tr>
<tr><td><span>Route line when a unit is clicked</span></td><td><span>on, every kind</span></td><td><code>routeLine</code> (true / false / kind / list), <code>show.routeLine</code></td></tr>
<tr><td><span>Click card (name, status, mobile, distance)</span></td><td>on</td><td><code>show.navCard</code></td></tr>
<tr><td><span>Drive mode (3D, map turns, follows the unit)</span></td><td><span>on, every kind</span></td><td><code>drive</code>, <code>driveTilt</code>, <code>driveCamera</code>, <code>driveViewM</code></td></tr>
<tr><td><span>Direction card (arrow, distance, instruction)</span></td><td>on</td><td><code>show.driveCards</code></td></tr>
<tr><td><span>Traffic card (Slow down / Road clear; vehicles only)</span></td><td>on</td><td><code>show.trafficWarning</code></td></tr>
<tr><td><span>Stats card (arrival, time, distance)</span></td><td><b>off</b></td><td><code>show.driveStats: true</code></td></tr>
<tr><td><span>Side card (employee or forklift driver)</span></td><td>on</td><td><code>show.employeeCard</code></td></tr>
<tr><td><span>Spoken directions, woman or man</span></td><td><span>on, woman (after the first tap)</span></td><td><code>voice</code>, <code>voiceGender</code>, <code>voiceLang</code>, <code>show.voiceButton</code>, <code>ui</code> <span>in</span> <code>server.json</code></td></tr>
<tr><td><span>Pick card with the Picked button</span></td><td><span>off (on in the employee, forklift and robot views)</span></td><td><code>pickCard</code>, <code>pickPost</code>, <code>show.pickCard</code></td></tr>
<tr><td><span>Batch number and order number</span></td><td>on</td><td><code>show.batchNumbers</code></td></tr>
<tr><td><span>Identity badges on markers</span></td><td>on</td><td><code>show.badges</code></td></tr>
<tr><td><span>Next pick in the tooltip</span></td><td>on</td><td><code>show.tipNextPick</code></td></tr>
<tr><td><span>Screen for one person</span></td><td><code>'manager'</code></td><td><code>view</code> (<code>'employee'</code> | <code>'forklift'</code> | <code>'robot'</code>), <code>unit</code>, <code>autoDrive</code></td></tr></table></div>
<div class="note"><span><b>Robots and chargers:</b> robots are drawn only when the live data contains vehicles with <code>type:"agv"</code>; chargers are drawn only while robots exist (or set <code>chargers:false</code>). In the sample, W2 has no robots, so it shows none.</span></div>
`,si:`


<p>\u0DC4\u0DD0\u0DB8 variable \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 <code>true</code> (\u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2) \u0DC4\u0DDD <code>false</code> (\u0DC3\u0D9F\u0DC0\u0DBA\u0DD2). \u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD <code>true</code>. <code>show</code> \u0DC4\u0DD2 \u0DC4\u0DDD <code>map.setShow()</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1; admin console \u0DC4\u0DD2 checkbox \u0DBD\u0DD9\u0DC3 \u0D87\u0DAD.</p>
<table><tr><th><span>\u0D9A\u0DAB\u0DCA\u0DA9\u0DCF\u0DBA\u0DB8</span></th><th><span>Variables</span></th></tr>
<tr><td><span>Header</span></td><td><code>header</code> <code>title</code> <code>warehouseSelect</code> <code>floor</code> <code>pills</code> <code>workersPill</code> <code>vehiclesPill</code> <code>alertsPill</code> <code>liveBadge</code></td></tr>
<tr><td><span>\u0DB4\u0DCF\u0DBD\u0DB1</span></td><td><code>legend</code> <code>scaleBar</code> <code>layerButtons</code> <code>zoomButtons</code> <code>themeButton</code></td></tr>
<tr><td><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8</span></td><td><code>zones</code> <code>aisles</code> <code>gates</code> <code>gateBadges</code> <code>rackLabels</code> <code>stations</code> <code>parking</code> <code>cartStands</code> <code>restRooms</code> <code>packStations</code> <code>grid</code></td></tr>
<tr><td><span>Drive \u0DC3\u0DC4 cards</span></td><td><code>routeLine</code> <code>navCard</code> <code>driveCards</code> <code>driveStats</code> (off) <code>pickCard</code> <code>trafficWarning</code> <code>badges</code> <code>batchNumbers</code> <code>employeeCard</code> <code>voiceButton</code> <code>tipNextPick</code></td></tr>
<tr><td><span>\u0DC3\u0DA2\u0DD3\u0DC0\u0DD3</span></td><td><code>chargers</code> <code>driverNames</code> <code>vehicles</code> <code>workers</code> <code>carts</code> <code>loadLabels</code> <code>alertBadges</code> <code>picks</code></td></tr>
<tr><td><span>Tooltip</span></td><td><code>tooltip</code> <code>tipCapacity</code> <code>tipBinGrid</code> <code>tipMovements</code> <code>tipItems</code> <code>tipGates</code> <code>tipVehicles</code></td></tr></table>
<h3><span>Navigation \u0DC0\u0DD2\u0DC1\u0DDA\u0DC2\u0DCF\u0D82\u0D9C: \u0DB8\u0DDC\u0DB1\u0DC0\u0DCF on \u0DAF, \u0D92\u0DC0\u0DCF \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1\u0DDA \u0D9A\u0DD9\u0DC3\u0DDA\u0DAF</span></h3>
<div class="scroll"><table><tr><th><span>\u0DC0\u0DD2\u0DC1\u0DDA\u0DC2\u0DCF\u0D82\u0D9C\u0DBA</span></th><th><span>\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA</span></th><th><span>\u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1\u0DDA</span></th></tr>
<tr><td><span>\u0D92\u0D9A\u0D9A\u0DBA\u0D9A\u0DCA click \u0D9A\u0DC5 \u0DC0\u0DD2\u0DA7 route line</span></td><td><span>on, \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DC0\u0DBB\u0DCA\u0D9C</span></td><td><code>routeLine</code> (true / false / kind / list), <code>show.routeLine</code></td></tr>
<tr><td><span>Click card (\u0DB1\u0DB8, \u0DAD\u0DAD\u0DCA\u0DAD\u0DCA\u0DC0\u0DBA, mobile, \u0DAF\u0DD4\u0DBB)</span></td><td>on</td><td><code>show.navCard</code></td></tr>
<tr><td><span>Drive mode (3D, \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC4\u0DD0\u0DBB\u0DDA, \u0D92\u0D9A\u0D9A\u0DBA \u0D85\u0DB1\u0DD4\u0D9C\u0DB8\u0DB1\u0DBA)</span></td><td><span>on, \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DC0\u0DBB\u0DCA\u0D9C</span></td><td><code>drive</code>, <code>driveTilt</code>, <code>driveCamera</code>, <code>driveViewM</code></td></tr>
<tr><td><span>\u0DAF\u0DD2\u0DC1\u0DCF card (\u0D8A\u0DAD\u0DBD\u0DBA, \u0DAF\u0DD4\u0DBB, \u0D8B\u0DB4\u0DAF\u0DD9\u0DC3)</span></td><td>on</td><td><code>show.driveCards</code></td></tr>
<tr><td><span>Traffic card (Slow down / Road clear; \u0DC0\u0DCF\u0DC4\u0DB1 \u0DB4\u0DB8\u0DAB\u0DD2)</span></td><td>on</td><td><code>show.trafficWarning</code></td></tr>
<tr><td><span>Stats card (\u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DD3\u0DB8, \u0D9A\u0DCF\u0DBD\u0DBA, \u0DAF\u0DD4\u0DBB)</span></td><td><b>off</b></td><td><code>show.driveStats: true</code></td></tr>
<tr><td><span>\u0DB4\u0DD0\u0DAD\u0DD2 card (\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF \u0DC4\u0DDD forklift driver)</span></td><td>on</td><td><code>show.employeeCard</code></td></tr>
<tr><td><span>\u0D9A\u0DAE\u0DB1 \u0DAF\u0DD2\u0DC1\u0DCF, \u0D9C\u0DD0\u0DC4\u0DD0\u0DAB\u0DD4 \u0DC4\u0DDD \u0DB4\u0DD2\u0DBB\u0DD2\u0DB8\u0DD2</span></td><td><span>on, \u0D9C\u0DD0\u0DC4\u0DD0\u0DAB\u0DD4 (\u0DB4\u0DC5\u0DB8\u0DD4 tap \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DC3\u0DD4)</span></td><td><code>voice</code>, <code>voiceGender</code>, <code>voiceLang</code>, <code>show.voiceButton</code>, <code>ui</code> <span>\u0DC4\u0DD2</span> <code>server.json</code></td></tr>
<tr><td><span>Picked \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8 \u0DC3\u0DC4\u0DD2\u0DAD pick card</span></td><td><span>off (employee, forklift, robot views \u0DC0\u0DBD on)</span></td><td><code>pickCard</code>, <code>pickPost</code>, <code>show.pickCard</code></td></tr>
<tr><td><span>Batch \u0D85\u0D82\u0D9A\u0DBA \u0DC3\u0DC4 order \u0D85\u0D82\u0D9A\u0DBA</span></td><td>on</td><td><code>show.batchNumbers</code></td></tr>
<tr><td><span>Marker \u0DC0\u0DBD \u0D85\u0DB1\u0DB1\u0DCA\u200D\u0DBA\u0DAD\u0DCF badges</span></td><td>on</td><td><code>show.badges</code></td></tr>
<tr><td><span>Tooltip \u0D91\u0D9A\u0DDA \u0D8A\u0DC5\u0D9F pick \u0D91\u0D9A</span></td><td>on</td><td><code>show.tipNextPick</code></td></tr>
<tr><td><span>\u0D91\u0D9A\u0DCA \u0DB4\u0DD4\u0DAF\u0DCA\u0D9C\u0DBD\u0DBA\u0DD9\u0D9A\u0DD4\u0D9C\u0DDA \u0DAD\u0DD2\u0DBB\u0DBA</span></td><td><code>'manager'</code></td><td><code>view</code> (<code>'employee'</code> | <code>'forklift'</code> | <code>'robot'</code>), <code>unit</code>, <code>autoDrive</code></td></tr></table></div>
<div class="note"><span><b>Robots \u0DC3\u0DC4 chargers:</b> \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD\u0DC0\u0DBD <code>type:"agv"</code> vehicles \u0DAD\u0DD2\u0DB6\u0DD4\u0DAB\u0DDC\u0DAD\u0DCA \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA robots \u0D87\u0DB3\u0DD9\u0DBA\u0DD2; robots \u0DC3\u0DD2\u0DA7\u0DD2\u0DB1 \u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA chargers \u0D87\u0DB3\u0DD9\u0DBA\u0DD2 (\u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA <code>chargers:false</code>). \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB\u0DBA\u0DDA W2 \u0DC4\u0DD2 robots \u0DB1\u0DD0\u0DAD\u0DD2 \u0DB1\u0DD2\u0DC3\u0DCF \u0D92\u0DC0\u0DCF \u0DB1\u0DDC\u0DB4\u0DD9\u0DB1\u0DDA.</span></div>
`}},features:{id:"features",cat:"features",title:{en:"What is shown (enabled features) and the data behind it",si:"\u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 \u0DAF\u0DDA (enabled features) \u0DC3\u0DC4 \u0D92 \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3 \u0D87\u0DAD\u0DD2 \u0DAF\u0DAD\u0DCA\u0DAD"},html:{en:`

<p>Everything on the map is a <b>feature</b> with a show/hide variable. <b>All features are enabled by default</b> (<span class="on-chip">on</span>). A feature appears when it is enabled <b>and</b> the data for it exists. The picture below numbers every part of the screen; the table explains each number: the variable, what you see, and what to pass to get it.</p>

<svg class="dg" viewBox="0 0 900 540" role="img" aria-label="Annotated map screen">
<rect class="bx" x="1" y="1" width="898" height="538" rx="6"/>
<text x="20" y="38" style="font-size:20px">Production hall 2</text>
<rect class="bx" x="200" y="18" width="150" height="28" rx="4"/><text class="sm" x="212" y="37">Production hall 2  v</text>
<rect class="bg" x="360" y="18" width="100" height="28" rx="4"/><text class="sm" x="372" y="37">Floor 4 \xB7 keep left</text>
<rect class="bx" x="560" y="14" width="86" height="30" rx="15"/><text class="sm" x="578" y="34">o 50  v</text>
<rect class="bx" x="654" y="14" width="86" height="30" rx="15"/><text class="sm" x="672" y="34">F 30  v</text>
<rect class="bx" x="748" y="14" width="86" height="30" rx="15"/><text class="sm" x="766" y="34">! 3  v</text>
<circle cx="800" cy="62" r="4" fill="#d92d3a"/><text class="sm" x="808" y="66" style="fill:#d92d3a">Live</text>
<rect class="bx" x="14" y="74" width="170" height="168" rx="4"/><text class="b" x="26" y="96">Legend</text><rect class="bg" x="26" y="106" width="146" height="20" rx="3"/><text class="sm" x="30" y="120">Rack design | Stock level</text><text class="sm" x="26" y="146">Pallet rack  Bulk floor</text><text class="sm" x="26" y="164">IN gate  OUT gate</text><text class="sm" x="26" y="182">Go road  Come road</text><text class="sm" x="26" y="200">Parking  Cart stand</text><text class="sm" x="26" y="218">Rest room  Packing</text>
<rect class="bg" x="214" y="74" width="672" height="400" rx="6" style="opacity:.55"/>
<rect x="250" y="110" width="150" height="60" fill="#a9bad4" stroke="#8aa0c4"/><path class="ln" d="M287 110V170M325 110V170M362 110V170M250 140H400" style="stroke:#fff"/><text class="sm" x="250" y="104">R03</text>
<rect x="300" y="110" width="37" height="30" fill="none" stroke="#f08c2e" stroke-width="2.5"/>
<rect x="450" y="110" width="110" height="60" fill="#dcb88c" stroke="#c19a6d"/><text class="sm" x="450" y="104">R04</text>
<rect x="640" y="104" width="110" height="70" fill="none" stroke="#9fbfae" stroke-dasharray="4 3"/><text class="sm" x="646" y="120">Rest room</text><rect x="700" y="140" width="40" height="26" fill="none" stroke="#5b636e"/><text class="sm" x="706" y="157">Pack</text>
<path d="M214 204H886" stroke="#9aa1a9" stroke-dasharray="6 4" fill="none"/><path d="M214 214H886" stroke="#9aa1a9" fill="none"/>
<rect x="214" y="300" width="72" height="36" rx="4" fill="var(--card)" stroke="#5aa57f" stroke-width="1.5"/><text class="sm" x="228" y="323" style="fill:#5aa57f">IN 1</text><circle cx="286" cy="300" r="9" fill="var(--card)" stroke="#5aa57f"/><text class="sm" x="283" y="304" style="fill:#5aa57f">4</text>
<rect x="812" y="300" width="72" height="36" rx="4" fill="var(--card)" stroke="#5b636e" stroke-width="1.5"/><text class="sm" x="826" y="323">OUT 2</text>
<path d="M250 320H800" stroke="#9aa1a9" stroke-dasharray="6 4" fill="none"/><path d="M250 330H800" stroke="#9aa1a9" fill="none"/>
<rect x="410" y="190" width="28" height="28" rx="4" fill="#2b3a52"/><text class="cnt" x="424" y="209" style="font-size:10px">FL</text><text class="sm" x="442" y="184">12</text><circle cx="438" cy="190" r="6" fill="#d6456b"/>
<circle cx="520" cy="224" r="12" fill="var(--card)" stroke="#2b3a52"/><text class="sm mid" x="520" y="228">e</text>
<rect x="548" y="218" width="18" height="14" rx="3" fill="var(--card)" stroke="#5b636e"/>
<rect x="430" y="344" width="200" height="92" rx="4" class="bx"/><text class="b" x="442" y="364">Forklift 07</text><text class="sm" x="442" y="384">Driver: Isuru G. \xB7 EMP-014</text><text class="sm" x="442" y="402">Item: ITM-004 Tea \xB7 qty 12</text><text class="sm" x="442" y="420">Step: Going to pick</text>
<rect class="bx" x="14" y="486" width="76" height="40" rx="4"/><text class="sm" x="22" y="502">10 m</text><path d="M22 508H70" stroke="var(--ink)"/>
<rect class="bx" x="100" y="490" width="102" height="32" rx="4"/><path class="ln" d="M134 490V522M168 490V522"/>
<rect class="bx" x="660" y="490" width="72" height="32" rx="4"/><path class="ln" d="M696 490V522"/><rect class="bx" x="744" y="490" width="34" height="32" rx="4"/><rect class="bx" x="790" y="490" width="34" height="32" rx="4"/>
<g id="callouts">
<circle class="cn" cx="12" cy="26" r="9"/><text class="cnt" x="12" y="30">1</text>
<circle class="cn" cx="206" cy="16" r="9"/><text class="cnt" x="206" y="20">2</text>
<circle class="cn" cx="366" cy="16" r="9"/><text class="cnt" x="366" y="20">3</text>
<circle class="cn" cx="566" cy="12" r="9"/><text class="cnt" x="566" y="16">4</text>
<circle class="cn" cx="660" cy="12" r="9"/><text class="cnt" x="660" y="16">5</text>
<circle class="cn" cx="754" cy="12" r="9"/><text class="cnt" x="754" y="16">6</text>
<circle class="cn" cx="846" cy="62" r="9"/><text class="cnt" x="846" y="66">7</text>
<circle class="cn" cx="20" cy="82" r="9"/><text class="cnt" x="20" y="86">8</text>
<circle class="cn" cx="256" cy="100" r="9"/><text class="cnt" x="256" y="104">9</text>
<circle class="cn" cx="860" cy="209" r="9"/><text class="cnt" x="860" y="213">10</text>
<circle class="cn" cx="222" cy="296" r="9"/><text class="cnt" x="222" y="300">11</text>
<circle class="cn" cx="410" cy="192" r="9"/><text class="cnt" x="410" y="196">12</text>
<circle class="cn" cx="500" cy="212" r="9"/><text class="cnt" x="500" y="216">13</text>
<circle class="cn" cx="574" cy="216" r="9"/><text class="cnt" x="574" y="220">14</text>
<circle class="cn" cx="746" cy="106" r="9"/><text class="cnt" x="746" y="110">15</text>
<circle class="cn" cx="342" cy="112" r="9"/><text class="cnt" x="342" y="116">16</text>
<circle class="cn" cx="450" cy="176" r="9"/><text class="cnt" x="450" y="180">17</text>
<circle class="cn" cx="636" cy="344" r="9"/><text class="cnt" x="636" y="348">18</text>
<circle class="cn" cx="22" cy="480" r="9"/><text class="cnt" x="22" y="484">19</text>
<circle class="cn" cx="108" cy="486" r="9"/><text class="cnt" x="108" y="490">20</text>
<circle class="cn" cx="668" cy="486" r="9"/><text class="cnt" x="668" y="490">21</text>
<circle class="cn" cx="798" cy="486" r="9"/><text class="cnt" x="798" y="490">22</text>
</g>
</svg>
<div class="scroll"><table><tr><th>#</th><th><span>Variable (all on by default)</span></th><th><span>What you see</span></th><th><span>Data to pass</span></th></tr>
<tr><td><span class="nb">1</span></td><td><code>title</code></td><td><span>Warehouse name</span></td><td>layout &rarr; <code>name</code></td></tr>
<tr><td><span class="nb">2</span></td><td><code>warehouseSelect</code></td><td><span>Menu to switch warehouse</span></td><td>layout &rarr; <code>warehouses[]</code> (<span>hide it if you have one warehouse</span>)</td></tr>
<tr><td><span class="nb">3</span></td><td><code>floor</code></td><td><span>Floor chip + "keep left / right"</span></td><td><code>floor</code>, <code>traffic.leftHand</code></td></tr>
<tr><td><span class="nb">4</span></td><td><code>pills</code>, <code>workersPill</code></td><td><span>Employees count + list panel</span></td><td><code>workers[]</code>, <code>stats.employees</code></td></tr>
<tr><td><span class="nb">5</span></td><td><code>vehiclesPill</code></td><td><span>Forklifts + robots count and list</span></td><td><code>vehicles[]</code></td></tr>
<tr><td><span class="nb">6</span></td><td><code>alertsPill</code></td><td><span>Alert count and list</span></td><td><code>alerts[]</code></td></tr>
<tr><td><span class="nb">7</span></td><td><code>liveBadge</code></td><td><span>Red dot "Live" / grey "Offline"</span></td><td><span>the stream connection (nothing to pass)</span></td></tr>
<tr><td><span class="nb">8</span></td><td><code>legend</code></td><td><span>Legend card</span></td><td><code>rackTypes[]</code></td></tr>
<tr><td><span class="nb">9</span></td><td><code>rackLabels</code>, <code>grid</code>, <code>zones</code></td><td><span>Racks with bays, names, zones</span></td><td><code>racks[]</code> + <code>bayList</code>, <code>zones[]</code>, <span>stock colours</span>: <code>/api/fill</code></td></tr>
<tr><td><span class="nb">10</span></td><td><code>aisles</code></td><td><span>Go (dashed) and come (solid) roads</span></td><td><code>lanes[]</code>, <code>traffic.leftHand</code></td></tr>
<tr><td><span class="nb">11</span></td><td><code>gates</code>, <code>gateBadges</code></td><td><span>IN / OUT gates, truck count badge, closed state</span></td><td><code>docks[]</code>, <code>gates[]</code></td></tr>
<tr><td><span class="nb">12</span></td><td><code>vehicles</code>, <code>loadLabels</code>, <code>driverNames</code></td><td><span>Forklift / robot markers, quantity label, driver name</span></td><td><code>vehicles[]</code> (<code>x, y, label, operator</code>)</td></tr>
<tr><td><span class="nb">13</span></td><td><code>workers</code></td><td><span>Employee markers</span></td><td><code>workers[]</code></td></tr>
<tr><td><span class="nb">14</span></td><td><code>carts</code>, <code>cartStands</code></td><td><span>Hand carts and their stands</span></td><td><code>carts[]</code>, <code>cartStands[]</code></td></tr>
<tr><td><span class="nb">15</span></td><td><code>restRooms</code>, <code>packStations</code>, <code>parking</code>, <code>stations</code>, <code>chargers</code></td><td><span>Rest room, packing tables, parking slots, special spots, chargers (only when robots exist)</span></td><td><code>restRooms[]</code>, <code>packStations[]</code>, <code>parking[]</code>, <code>spots[]</code></td></tr>
<tr><td><span class="nb">16</span></td><td><code>picks</code>, <code>routeLine</code>, <code>navCard</code></td><td><span>Orange outline on the bay being picked; the blue route line and the next-pick card of a clicked marker</span></td><td><code>picks[]</code></td></tr>
<tr><td><span class="nb">17</span></td><td><code>alertBadges</code></td><td><span>Red dot on a vehicle with an alert</span></td><td><code>alert: true</code> / <code>alerts[]</code></td></tr>
<tr><td><span class="nb">18</span></td><td><code>tooltip</code>, <code>tipCapacity</code>, <code>tipBinGrid</code>, <code>tipMovements</code>, <code>tipItems</code>, <code>tipGates</code>, <code>tipVehicles</code></td><td><span>Hover card. Each <code>tip...</code> variable switches one part of it.</span></td><td><span>whatever the thing under the mouse has</span></td></tr>
<tr><td><span class="nb">19</span></td><td><code>scaleBar</code></td><td><span>Metre / feet scale</span></td><td>-</td></tr>
<tr><td><span class="nb">20</span></td><td><code>layerButtons</code></td><td><span>Roads, colour mode, picks toggles</span></td><td>-</td></tr>
<tr><td><span class="nb">21</span></td><td><code>zoomButtons</code></td><td><span>Zoom in / out, fit</span></td><td>-</td></tr>
<tr><td><span class="nb">22</span></td><td><code>themeButton</code></td><td><span>Moon / sun theme button</span></td><td>-</td></tr></table></div>
<p><code>header</code> hides the whole top bar (1-7); <code>pills</code> hides pills 4-6 together; <code>liveBadge</code> hides 7. <code>entities</code> (<code>'both'</code> or <code>'auto'</code>) decides which markers (12, 13) are drawn when both kinds arrive.</p>


<h3><span>Try it: switch features on and off on the real map</span></h3>
<p>This is the real map (the package server must be running, see Quick start). Tick or untick a variable: the map changes at once, and the code to copy appears below.</p>

<div class="pg" id="pg">
  <div class="pg-side">
    <div><b><span>Enabled:</span></b> <span class="pg-count">-</span></div>
    <div style="display:flex;gap:6px;margin:6px 0"><button class="tool" data-a="all" type="button"><span>All on</span></button><button class="tool" data-a="none" type="button"><span>All off</span></button></div>
    <h4>Theme</h4><select data-a="theme"><option value="light">light</option><option value="dark">dark</option><option value="auto">auto</option></select>
    <h4>colorMode</h4><select data-a="color"><option value="type">type (rack design)</option><option value="stock">stock (stock level)</option></select>
    <h4>entities</h4><select data-a="entities"><option value="both">both</option><option value="auto">auto</option></select>
    <div class="pg-list"></div>
  </div>
  <div class="pg-main">
    <iframe class="pg-frame" src="../viewer/index.html?theme=light" title="Warehouse map"></iframe>
    <div class="pg-warn warn" style="display:none"><span>The map could not load. Start the package server (<code>npm start</code>) and open this page from <code>http://127.0.0.1:5173/docs/</code>.</span></div>
    <pre class="pg-pre" style="margin:0"><code class="pg-code"></code></pre>
  </div>
</div>
`,si:`


<p>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DDA \u0DC4\u0DD0\u0DB8 \u0DAF\u0DD9\u0DBA\u0D9A\u0DCA\u0DB8 show/hide variable \u0D91\u0D9A\u0D9A\u0DCA \u0D87\u0DAD\u0DD2 <b>feature</b> \u0D91\u0D9A\u0D9A\u0DD2. <b>\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 features enabled</b> (<span class="on-chip">on</span>). Feature \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DD9\u0DB1\u0DD9\u0DB1\u0DCA\u0DB1\u0DDA \u0D91\u0DBA enabled \u0DC0\u0DD3 <b>\u0DC3\u0DC4</b> \u0D92 \u0DC3\u0DB3\u0DC4\u0DCF \u0DAF\u0DAD\u0DCA\u0DAD \u0DAD\u0DD2\u0DB6\u0DD9\u0DB1 \u0DC0\u0DD2\u0DA7\u0DBA. \u0DB4\u0DC4\u0DAD \u0DBB\u0DD6\u0DB4\u0DBA\u0DD9\u0DB1\u0DCA \u0DAD\u0DD2\u0DBB\u0DBA\u0DDA \u0DC4\u0DD0\u0DB8 \u0D9A\u0DDC\u0DA7\u0DC3\u0D9A\u0DA7\u0DB8 \u0D85\u0D82\u0D9A\u0DBA\u0D9A\u0DCA \u0DAF\u0DD3 \u0D87\u0DAD; \u0DC0\u0D9C\u0DD4\u0DC0\u0DD9\u0DB1\u0DCA \u0DC4\u0DD0\u0DB8 \u0D85\u0D82\u0D9A\u0DBA\u0D9A\u0DCA\u0DB8 \u0DB4\u0DD0\u0DC4\u0DD0\u0DAF\u0DD2\u0DBD\u0DD2 \u0D9A\u0DBB\u0DBA\u0DD2: variable \u0D91\u0D9A, \u0DB4\u0DD9\u0DB1\u0DD9\u0DB1 \u0DAF\u0DDA, \u0DC3\u0DC4 \u0D91\u0DBA \u0DBD\u0DB6\u0DCF \u0D9C\u0DD0\u0DB1\u0DD3\u0DB8\u0DA7 \u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4 \u0DAF\u0DDA.</p>
<svg class="dg" viewBox="0 0 900 540" role="img" aria-label="Annotated map screen">
<rect class="bx" x="1" y="1" width="898" height="538" rx="6"/>
<text x="20" y="38" style="font-size:20px">Production hall 2</text>
<rect class="bx" x="200" y="18" width="150" height="28" rx="4"/><text class="sm" x="212" y="37">Production hall 2  v</text>
<rect class="bg" x="360" y="18" width="100" height="28" rx="4"/><text class="sm" x="372" y="37">Floor 4 \xB7 keep left</text>
<rect class="bx" x="560" y="14" width="86" height="30" rx="15"/><text class="sm" x="578" y="34">o 50  v</text>
<rect class="bx" x="654" y="14" width="86" height="30" rx="15"/><text class="sm" x="672" y="34">F 30  v</text>
<rect class="bx" x="748" y="14" width="86" height="30" rx="15"/><text class="sm" x="766" y="34">! 3  v</text>
<circle cx="800" cy="62" r="4" fill="#d92d3a"/><text class="sm" x="808" y="66" style="fill:#d92d3a">Live</text>
<rect class="bx" x="14" y="74" width="170" height="168" rx="4"/><text class="b" x="26" y="96">Legend</text><rect class="bg" x="26" y="106" width="146" height="20" rx="3"/><text class="sm" x="30" y="120">Rack design | Stock level</text><text class="sm" x="26" y="146">Pallet rack  Bulk floor</text><text class="sm" x="26" y="164">IN gate  OUT gate</text><text class="sm" x="26" y="182">Go road  Come road</text><text class="sm" x="26" y="200">Parking  Cart stand</text><text class="sm" x="26" y="218">Rest room  Packing</text>
<rect class="bg" x="214" y="74" width="672" height="400" rx="6" style="opacity:.55"/>
<rect x="250" y="110" width="150" height="60" fill="#a9bad4" stroke="#8aa0c4"/><path class="ln" d="M287 110V170M325 110V170M362 110V170M250 140H400" style="stroke:#fff"/><text class="sm" x="250" y="104">R03</text>
<rect x="300" y="110" width="37" height="30" fill="none" stroke="#f08c2e" stroke-width="2.5"/>
<rect x="450" y="110" width="110" height="60" fill="#dcb88c" stroke="#c19a6d"/><text class="sm" x="450" y="104">R04</text>
<rect x="640" y="104" width="110" height="70" fill="none" stroke="#9fbfae" stroke-dasharray="4 3"/><text class="sm" x="646" y="120">Rest room</text><rect x="700" y="140" width="40" height="26" fill="none" stroke="#5b636e"/><text class="sm" x="706" y="157">Pack</text>
<path d="M214 204H886" stroke="#9aa1a9" stroke-dasharray="6 4" fill="none"/><path d="M214 214H886" stroke="#9aa1a9" fill="none"/>
<rect x="214" y="300" width="72" height="36" rx="4" fill="var(--card)" stroke="#5aa57f" stroke-width="1.5"/><text class="sm" x="228" y="323" style="fill:#5aa57f">IN 1</text><circle cx="286" cy="300" r="9" fill="var(--card)" stroke="#5aa57f"/><text class="sm" x="283" y="304" style="fill:#5aa57f">4</text>
<rect x="812" y="300" width="72" height="36" rx="4" fill="var(--card)" stroke="#5b636e" stroke-width="1.5"/><text class="sm" x="826" y="323">OUT 2</text>
<path d="M250 320H800" stroke="#9aa1a9" stroke-dasharray="6 4" fill="none"/><path d="M250 330H800" stroke="#9aa1a9" fill="none"/>
<rect x="410" y="190" width="28" height="28" rx="4" fill="#2b3a52"/><text class="cnt" x="424" y="209" style="font-size:10px">FL</text><text class="sm" x="442" y="184">12</text><circle cx="438" cy="190" r="6" fill="#d6456b"/>
<circle cx="520" cy="224" r="12" fill="var(--card)" stroke="#2b3a52"/><text class="sm mid" x="520" y="228">e</text>
<rect x="548" y="218" width="18" height="14" rx="3" fill="var(--card)" stroke="#5b636e"/>
<rect x="430" y="344" width="200" height="92" rx="4" class="bx"/><text class="b" x="442" y="364">Forklift 07</text><text class="sm" x="442" y="384">Driver: Isuru G. \xB7 EMP-014</text><text class="sm" x="442" y="402">Item: ITM-004 Tea \xB7 qty 12</text><text class="sm" x="442" y="420">Step: Going to pick</text>
<rect class="bx" x="14" y="486" width="76" height="40" rx="4"/><text class="sm" x="22" y="502">10 m</text><path d="M22 508H70" stroke="var(--ink)"/>
<rect class="bx" x="100" y="490" width="102" height="32" rx="4"/><path class="ln" d="M134 490V522M168 490V522"/>
<rect class="bx" x="660" y="490" width="72" height="32" rx="4"/><path class="ln" d="M696 490V522"/><rect class="bx" x="744" y="490" width="34" height="32" rx="4"/><rect class="bx" x="790" y="490" width="34" height="32" rx="4"/>
<g id="callouts">
<circle class="cn" cx="12" cy="26" r="9"/><text class="cnt" x="12" y="30">1</text>
<circle class="cn" cx="206" cy="16" r="9"/><text class="cnt" x="206" y="20">2</text>
<circle class="cn" cx="366" cy="16" r="9"/><text class="cnt" x="366" y="20">3</text>
<circle class="cn" cx="566" cy="12" r="9"/><text class="cnt" x="566" y="16">4</text>
<circle class="cn" cx="660" cy="12" r="9"/><text class="cnt" x="660" y="16">5</text>
<circle class="cn" cx="754" cy="12" r="9"/><text class="cnt" x="754" y="16">6</text>
<circle class="cn" cx="846" cy="62" r="9"/><text class="cnt" x="846" y="66">7</text>
<circle class="cn" cx="20" cy="82" r="9"/><text class="cnt" x="20" y="86">8</text>
<circle class="cn" cx="256" cy="100" r="9"/><text class="cnt" x="256" y="104">9</text>
<circle class="cn" cx="860" cy="209" r="9"/><text class="cnt" x="860" y="213">10</text>
<circle class="cn" cx="222" cy="296" r="9"/><text class="cnt" x="222" y="300">11</text>
<circle class="cn" cx="410" cy="192" r="9"/><text class="cnt" x="410" y="196">12</text>
<circle class="cn" cx="500" cy="212" r="9"/><text class="cnt" x="500" y="216">13</text>
<circle class="cn" cx="574" cy="216" r="9"/><text class="cnt" x="574" y="220">14</text>
<circle class="cn" cx="746" cy="106" r="9"/><text class="cnt" x="746" y="110">15</text>
<circle class="cn" cx="342" cy="112" r="9"/><text class="cnt" x="342" y="116">16</text>
<circle class="cn" cx="450" cy="176" r="9"/><text class="cnt" x="450" y="180">17</text>
<circle class="cn" cx="636" cy="344" r="9"/><text class="cnt" x="636" y="348">18</text>
<circle class="cn" cx="22" cy="480" r="9"/><text class="cnt" x="22" y="484">19</text>
<circle class="cn" cx="108" cy="486" r="9"/><text class="cnt" x="108" y="490">20</text>
<circle class="cn" cx="668" cy="486" r="9"/><text class="cnt" x="668" y="490">21</text>
<circle class="cn" cx="798" cy="486" r="9"/><text class="cnt" x="798" y="490">22</text>
</g>
</svg>
<div class="scroll"><table><tr><th>#</th><th><span>Variable (\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD on)</span></th><th><span>\u0DB4\u0DD9\u0DB1\u0DD9\u0DB1 \u0DAF\u0DDA</span></th><th><span>\u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4 \u0DAF\u0DAD\u0DCA\u0DAD</span></th></tr>
<tr><td><span class="nb">1</span></td><td><code>title</code></td><td><span>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0DDA \u0DB1\u0DB8</span></td><td>layout &rarr; <code>name</code></td></tr>
<tr><td><span class="nb">2</span></td><td><code>warehouseSelect</code></td><td><span>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DB1 menu \u0D91\u0D9A</span></td><td>layout &rarr; <code>warehouses[]</code> (<span>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DCA \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DB1\u0DB8\u0DCA \u0DC3\u0D9F\u0DC0\u0DB1\u0DCA\u0DB1</span>)</td></tr>
<tr><td><span class="nb">3</span></td><td><code>floor</code></td><td><span>\u0DAD\u0DA7\u0DCA\u0DA7\u0DD4 chip \u0D91\u0D9A + "keep left / right"</span></td><td><code>floor</code>, <code>traffic.leftHand</code></td></tr>
<tr><td><span class="nb">4</span></td><td><code>pills</code>, <code>workersPill</code></td><td><span>\u0DC3\u0DDA\u0DC0\u0D9A \u0D9C\u0DAB\u0DB1 + \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4 panel \u0D91\u0D9A</span></td><td><code>workers[]</code>, <code>stats.employees</code></td></tr>
<tr><td><span class="nb">5</span></td><td><code>vehiclesPill</code></td><td><span>Forklifts + robots \u0D9C\u0DAB\u0DB1 \u0DC3\u0DC4 \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0</span></td><td><code>vehicles[]</code></td></tr>
<tr><td><span class="nb">6</span></td><td><code>alertsPill</code></td><td><span>Alert \u0D9C\u0DAB\u0DB1 \u0DC3\u0DC4 \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0</span></td><td><code>alerts[]</code></td></tr>
<tr><td><span class="nb">7</span></td><td><code>liveBadge</code></td><td><span>\u0DBB\u0DAD\u0DD4 \u0DAD\u0DD2\u0DAD "Live" / \u0D85\u0DC5\u0DD4 "Offline"</span></td><td><span>stream \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0\u0DAD\u0DCF\u0DC0 (\u0DBA\u0DD0\u0DC0\u0DD3\u0DB8\u0DA7 \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD)</span></td></tr>
<tr><td><span class="nb">8</span></td><td><code>legend</code></td><td><span>Legend \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD</span></td><td><code>rackTypes[]</code></td></tr>
<tr><td><span class="nb">9</span></td><td><code>rackLabels</code>, <code>grid</code>, <code>zones</code></td><td><span>Bays, \u0DB1\u0DB8\u0DCA, zones \u0DC3\u0DC4\u0DD2\u0DAD racks</span></td><td><code>racks[]</code> + <code>bayList</code>, <code>zones[]</code>, <span>\u0DAD\u0DDC\u0D9C \u0DC0\u0DBB\u0DCA\u0DAB</span>: <code>/api/fill</code></td></tr>
<tr><td><span class="nb">10</span></td><td><code>aisles</code></td><td><span>Go (dashed) \u0DC3\u0DC4 come (solid) \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA</span></td><td><code>lanes[]</code>, <code>traffic.leftHand</code></td></tr>
<tr><td><span class="nb">11</span></td><td><code>gates</code>, <code>gateBadges</code></td><td><span>IN / OUT gates, truck \u0D9C\u0DAB\u0DB1 badge, \u0DC0\u0DC3\u0DCF \u0D87\u0DAD\u0DD2 \u0DAD\u0DAD\u0DCA\u0DAD\u0DCA\u0DC0\u0DBA</span></td><td><code>docks[]</code>, <code>gates[]</code></td></tr>
<tr><td><span class="nb">12</span></td><td><code>vehicles</code>, <code>loadLabels</code>, <code>driverNames</code></td><td><span>Forklift / robot markers, \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB \u0DBD\u0DDA\u0DB6\u0DBD\u0DBA, \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DD4 \u0DB1\u0DB8</span></td><td><code>vehicles[]</code> (<code>x, y, label, operator</code>)</td></tr>
<tr><td><span class="nb">13</span></td><td><code>workers</code></td><td><span>\u0DC3\u0DDA\u0DC0\u0D9A markers</span></td><td><code>workers[]</code></td></tr>
<tr><td><span class="nb">14</span></td><td><code>carts</code>, <code>cartStands</code></td><td><span>Hand carts \u0DC3\u0DC4 \u0D92\u0DC0\u0DCF\u0DBA\u0DDA stands</span></td><td><code>carts[]</code>, <code>cartStands[]</code></td></tr>
<tr><td><span class="nb">15</span></td><td><code>restRooms</code>, <code>packStations</code>, <code>parking</code>, <code>stations</code>, <code>chargers</code></td><td><span>Rest room, packing \u0DB8\u0DDA\u0DC3, parking slots, \u0DC0\u0DD2\u0DC1\u0DDA\u0DC2 \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1, chargers (robots \u0DC3\u0DD2\u0DA7\u0DD2\u0DB1 \u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0DD2)</span></td><td><code>restRooms[]</code>, <code>packStations[]</code>, <code>parking[]</code>, <code>spots[]</code></td></tr>
<tr><td><span class="nb">16</span></td><td><code>picks</code>, <code>routeLine</code>, <code>navCard</code></td><td><span>Pick \u0D9A\u0DBB\u0DB1 bay \u0D91\u0D9A \u0DC0\u0DA7\u0DCF \u0DAD\u0DD0\u0DB9\u0DD2\u0DBD\u0DD2 \u0DBB\u0DDA\u0D9B\u0DCF\u0DC0</span></td><td><code>picks[]</code></td></tr>
<tr><td><span class="nb">17</span></td><td><code>alertBadges</code></td><td><span>Alert \u0D87\u0DAD\u0DD2 vehicle \u0D91\u0D9A\u0DDA \u0DBB\u0DAD\u0DD4 \u0DAD\u0DD2\u0DAD</span></td><td><code>alert: true</code> / <code>alerts[]</code></td></tr>
<tr><td><span class="nb">18</span></td><td><code>tooltip</code>, <code>tipCapacity</code>, <code>tipBinGrid</code>, <code>tipMovements</code>, <code>tipItems</code>, <code>tipGates</code>, <code>tipVehicles</code></td><td><span>Hover \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD. \u0DC4\u0DD0\u0DB8 <code>tip...</code> variable \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 \u0D91\u0DC4\u0DD2 \u0D91\u0D9A\u0DCA \u0D9A\u0DDC\u0DA7\u0DC3\u0D9A\u0DCA \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2.</span></td><td><span>mouse \u0D91\u0D9A \u0DBA\u0DA7\u0DD2\u0DB1\u0DCA \u0D87\u0DAD\u0DD2 \u0DAF\u0DD9\u0DBA\u0DA7 \u0D85\u0DAF\u0DCF\u0DC5 \u0DAF\u0DAD\u0DCA\u0DAD</span></td></tr>
<tr><td><span class="nb">19</span></td><td><code>scaleBar</code></td><td><span>\u0DB8\u0DD3\u0DA7\u0DBB\u0DCA / \u0D85\u0DA9\u0DD2 \u0DB4\u0DBB\u0DD2\u0DB8\u0DCF\u0DAB\u0DBA</span></td><td>-</td></tr>
<tr><td><span class="nb">20</span></td><td><code>layerButtons</code></td><td><span>Roads, \u0DC0\u0DBB\u0DCA\u0DAB \u0D9A\u0DCA\u200D\u0DBB\u0DB8\u0DBA, picks toggles</span></td><td>-</td></tr>
<tr><td><span class="nb">21</span></td><td><code>zoomButtons</code></td><td><span>Zoom in / out, fit</span></td><td>-</td></tr>
<tr><td><span class="nb">22</span></td><td><code>themeButton</code></td><td><span>\u0DC3\u0DB3 / \u0DC3\u0DD6\u0DBB\u0DCA\u0DBA theme \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8</span></td><td>-</td></tr></table></div>

<p><code>header</code> \u0DB8\u0DD4\u0DC5\u0DD4 \u0D89\u0DC4\u0DC5 \u0DAD\u0DD3\u0DBB\u0DD4\u0DC0\u0DB8 (1-7) \u0DC3\u0D9F\u0DC0\u0DBA\u0DD2; <code>pills</code> pills 4-6 \u0D91\u0D9A\u0DC0\u0DBB \u0DC3\u0D9F\u0DC0\u0DBA\u0DD2; <code>liveBadge</code> 7 \u0DC3\u0D9F\u0DC0\u0DBA\u0DD2. <code>entities</code> (<code>'both'</code> \u0DC4\u0DDD <code>'auto'</code>) \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DAF\u0DD9\u0DC0\u0DBB\u0DCA\u0D9C\u0DBA\u0DB8 \u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DD9\u0DB1 \u0DC0\u0DD2\u0DA7 \u0D9A\u0DD4\u0DB8\u0DB1 markers (12, 13) \u0D87\u0DB3\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4\u0DAF \u0DAD\u0DD3\u0DBB\u0DAB\u0DBA \u0DC0\u0DDA.</p>

<h3><span>\u0D8B\u0DAD\u0DCA\u0DC3\u0DCF\u0DC4 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1: \u0DC3\u0DD0\u0DB6\u0DD1 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DDA features on / off \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1</span></h3>

<p>\u0DB8\u0DD9\u0DBA \u0DC3\u0DD0\u0DB6\u0DD1 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DBA\u0DD2 (package server \u0D91\u0D9A \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DB1\u0DCA\u0DB1 \u0D95\u0DB1, Quick start \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1). Variable \u0D91\u0D9A\u0D9A\u0DCA tick / untick \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1: \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D91\u0D9A\u0DC0\u0DBB\u0DB8 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DDA, \u0DB4\u0DD2\u0DA7\u0DB4\u0DAD\u0DCA \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 \u0D9A\u0DDA\u0DAD\u0DBA \u0DB4\u0DC4\u0DC5\u0DD2\u0DB1\u0DCA \u0DB4\u0DD9\u0DB1\u0DDA.</p>
<div class="pg" id="pg">
  <div class="pg-side">
    <div><b><span>Enabled:</span></b> <span class="pg-count">-</span></div>
    <div style="display:flex;gap:6px;margin:6px 0"><button class="tool" data-a="all" type="button"><span>\u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD on</span></button><button class="tool" data-a="none" type="button"><span>\u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD off</span></button></div>
    <h4>Theme</h4><select data-a="theme"><option value="light">light</option><option value="dark">dark</option><option value="auto">auto</option></select>
    <h4>colorMode</h4><select data-a="color"><option value="type">type (rack design)</option><option value="stock">stock (stock level)</option></select>
    <h4>entities</h4><select data-a="entities"><option value="both">both</option><option value="auto">auto</option></select>
    <div class="pg-list"></div>
  </div>
  <div class="pg-main">
    <iframe class="pg-frame" src="../viewer/index.html?theme=light" title="Warehouse map"></iframe>
    <div class="pg-warn warn" style="display:none"><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 load \u0DB1\u0DDC\u0DC0\u0DD4\u0DAB\u0DD2. Package server \u0D91\u0D9A (<code>npm start</code>) \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DD9\u0DB1 \u0DB8\u0DD9\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 <code>http://127.0.0.1:5173/docs/</code> \u0DC0\u0DD9\u0DAD\u0DD2\u0DB1\u0DCA \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></div>
    <pre class="pg-pre" style="margin:0"><code class="pg-code"></code></pre>
  </div>
</div>
`}},warehouses:{id:"warehouses",cat:"features",title:{en:"Warehouses, racks and locations",si:"\u0D9C\u0DB6\u0DA9\u0DCF, racks \u0DC3\u0DC4 \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1"},html:{en:`

<svg class="dg" viewBox="0 0 900 150" role="img" aria-label="Hierarchy">
<rect class="bb" x="0" y="14" width="120" height="58" rx="5"/><text class="b mid" x="60" y="38">warehouse</text><text class="sm mid" x="60" y="58">W1</text>
<rect class="bb" x="156" y="14" width="120" height="58" rx="5"/><text class="b mid" x="216" y="38">rack</text><text class="sm mid" x="216" y="58">R03</text>
<rect class="gg" x="312" y="14" width="120" height="58" rx="5"/><text class="b mid" x="372" y="38">bay</text><text class="sm mid" x="372" y="58">BY012</text>
<rect class="gg" x="468" y="14" width="120" height="58" rx="5"/><text class="b mid" x="528" y="38">shelf</text><text class="sm mid" x="528" y="58" data-en="S1 - S4 (4 per bay)" data-si="S1 - S4 (bay \u0D91\u0D9A\u0D9A\u0DA7 4)"></text>
<rect class="am" x="624" y="14" width="120" height="58" rx="5"/><text class="b mid" x="684" y="38">bin</text><text class="sm mid" x="684" y="58" data-en="BN1, BN2 (2 per shelf)" data-si="BN1, BN2 (shelf \u0D91\u0D9A\u0D9A\u0DA7 2)"></text>
<rect class="rd" x="780" y="14" width="120" height="58" rx="5"/><text class="b mid" x="840" y="38">item</text><text class="sm mid" x="840" y="58">ITM-004</text>
<path class="ar" d="M120 43H154"/><path class="ar" d="M276 43H310"/><path class="ar" d="M432 43H466"/><path class="ar" d="M588 43H622"/><path class="ar" d="M744 43H778"/>
<text class="mid" x="450" y="112" style="font-family:Consolas,monospace;font-size:15px">W1-R03-BY012-S2-BN1</text>
<text class="sm mid" x="450" y="134" data-en="location code = warehouse - rack - bay - shelf - bin" data-si="\u0DC3\u0DCA\u0DAE\u0DCF\u0DB1 \u0D9A\u0DDA\u0DAD\u0DBA = \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 - rack - bay - shelf - bin"></text>
</svg>
<p>A <b>bin</b> is the smallest storage place. Each bay has 4 shelves and each shelf has 2 bins (8 bins per bay). Location code: <code>W1-R03-BY012-S2-BN1</code> = warehouse W1, rack R03, bay 12, shelf 2, bin 1.</p>

<table><tr><th><span>Warehouse</span></th><th><span>Shape and size</span></th><th><span>Gates IN / OUT</span></th><th><span>Country</span></th></tr>
<tr><td>W1 Production hall 2</td><td><span>Rectangle with notches, 124 x 84 m</span></td><td>5 / 5</td><td>LK</td></tr>
<tr><td>W2 Small storeroom</td><td><span>Rectangle, 52 x 38 m</span></td><td>3 / 3</td><td>LK</td></tr>
<tr><td>W3 Cold &amp; bulk depot</td><td><span>L-shape, 96 x 66 m</span></td><td>5 / 3</td><td>GB</td></tr></table>
<p><b>Rack designs</b> (<code>data/rack-types.json</code>): pallet rack (blue-grey), bulk floor (green), shelving (tan), cold rack (light blue). Racks have different scales and bay sizes. Racks always keep at least 2 m from every aisle.</p>

<p><b>Where is what (JSON):</b> warehouse size <code>size</code>, <code>areaM2</code>, <code>outline</code> in <code>warehouses.json</code>; racks <code>racks[].position / size / bays / bayList</code>; stock per bin in <code>locations.json</code>. Coordinates are metres from the <b>top-left corner</b> of the warehouse (x to the right, y downwards).</p>

`,si:`

<svg class="dg" viewBox="0 0 900 150" role="img" aria-label="Hierarchy">
<rect class="bb" x="0" y="14" width="120" height="58" rx="5"/><text class="b mid" x="60" y="38">warehouse</text><text class="sm mid" x="60" y="58">W1</text>
<rect class="bb" x="156" y="14" width="120" height="58" rx="5"/><text class="b mid" x="216" y="38">rack</text><text class="sm mid" x="216" y="58">R03</text>
<rect class="gg" x="312" y="14" width="120" height="58" rx="5"/><text class="b mid" x="372" y="38">bay</text><text class="sm mid" x="372" y="58">BY012</text>
<rect class="gg" x="468" y="14" width="120" height="58" rx="5"/><text class="b mid" x="528" y="38">shelf</text><text class="sm mid" x="528" y="58" data-en="S1 - S4 (4 per bay)" data-si="S1 - S4 (bay \u0D91\u0D9A\u0D9A\u0DA7 4)"></text>
<rect class="am" x="624" y="14" width="120" height="58" rx="5"/><text class="b mid" x="684" y="38">bin</text><text class="sm mid" x="684" y="58" data-en="BN1, BN2 (2 per shelf)" data-si="BN1, BN2 (shelf \u0D91\u0D9A\u0D9A\u0DA7 2)"></text>
<rect class="rd" x="780" y="14" width="120" height="58" rx="5"/><text class="b mid" x="840" y="38">item</text><text class="sm mid" x="840" y="58">ITM-004</text>
<path class="ar" d="M120 43H154"/><path class="ar" d="M276 43H310"/><path class="ar" d="M432 43H466"/><path class="ar" d="M588 43H622"/><path class="ar" d="M744 43H778"/>
<text class="mid" x="450" y="112" style="font-family:Consolas,monospace;font-size:15px">W1-R03-BY012-S2-BN1</text>
<text class="sm mid" x="450" y="134" data-en="location code = warehouse - rack - bay - shelf - bin" data-si="\u0DC3\u0DCA\u0DAE\u0DCF\u0DB1 \u0D9A\u0DDA\u0DAD\u0DBA = \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 - rack - bay - shelf - bin"></text>
</svg>

<p><b>Bin</b> \u0DBA\u0DB1\u0DD4 \u0D9A\u0DD4\u0DA9\u0DCF\u0DB8 \u0D9C\u0DB6\u0DA9\u0DCF \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1\u0DBA\u0DBA\u0DD2. \u0DC4\u0DD0\u0DB8 bay \u0D91\u0D9A\u0D9A\u0DB8 shelves 4\u0D9A\u0DCA, \u0DC4\u0DD0\u0DB8 shelf \u0D91\u0D9A\u0D9A\u0DB8 bins 2\u0D9A\u0DCA (bay \u0D91\u0D9A\u0D9A\u0DA7 bins 8). \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1 \u0D9A\u0DDA\u0DAD\u0DBA: <code>W1-R03-BY012-S2-BN1</code> = \u0D9C\u0DB6\u0DA9\u0DCF W1, rack R03, bay 12, shelf 2, bin 1.</p>
<table><tr><th><span>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0</span></th><th><span>\u0DC4\u0DD0\u0DA9\u0DBA \u0DC3\u0DC4 \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA</span></th><th><span>Gates IN / OUT</span></th><th><span>\u0DBB\u0DA7</span></th></tr>
<tr><td>W1 Production hall 2</td><td><span>Notch \u0DC3\u0DC4\u0DD2\u0DAD \u0DC3\u0DD8\u0DA2\u0DD4\u0D9A\u0DDD\u0DAB\u0DCF\u0DC3\u0DCA\u200D\u0DBB\u0DBA, 124 x 84 m</span></td><td>5 / 5</td><td>LK</td></tr>
<tr><td>W2 Small storeroom</td><td><span>\u0DC3\u0DD8\u0DA2\u0DD4\u0D9A\u0DDD\u0DAB\u0DCF\u0DC3\u0DCA\u200D\u0DBB\u0DBA, 52 x 38 m</span></td><td>3 / 3</td><td>LK</td></tr>
<tr><td>W3 Cold &amp; bulk depot</td><td><span>L-\u0DC4\u0DD0\u0DA9\u0DBA, 96 x 66 m</span></td><td>5 / 3</td><td>GB</td></tr></table>

<p><b>Rack \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB</b> (<code>data/rack-types.json</code>): pallet rack (\u0DB1\u0DD2\u0DBD\u0DCA-\u0D85\u0DC5\u0DD4), bulk floor (\u0D9A\u0DDC\u0DC5), shelving (\u0DAF\u0DD4\u0DB9\u0DD4\u0DBB\u0DD4-\u0D9A\u0DC4), cold rack (\u0DBD\u0DCF \u0DB1\u0DD2\u0DBD\u0DCA). Racks \u0DC0\u0DBD\u0DA7 \u0DC0\u0DD2\u0DC0\u0DD2\u0DB0 \u0DB4\u0DBB\u0DD2\u0DB8\u0DCF\u0DAB \u0DC3\u0DC4 bay \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB \u0D87\u0DAD. Racks \u0DC4\u0DD0\u0DB8 aisle \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA\u0DB8 \u0D85\u0DC0\u0DB8 \u0DC0\u0DC1\u0DBA\u0DD9\u0DB1\u0DCA \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA 2\u0D9A\u0DCA \u0D88\u0DAD\u0DD2\u0DB1\u0DCA \u0DAD\u0DB6\u0DBA\u0DD2.</p>

<p><b>\u0DAF\u0DAD\u0DCA\u0DAD \u0D9A\u0DDC\u0DC4\u0DDA\u0DAF (JSON):</b> \u0D9C\u0DB6\u0DA9\u0DCF \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA <code>size</code>, <code>areaM2</code>, <code>outline</code> \u2014 <code>warehouses.json</code> \u0DC4\u0DD2; racks <code>racks[].position / size / bays / bayList</code>; bin \u0D91\u0D9A\u0D9A \u0DAD\u0DDC\u0D9C\u0DBA <code>locations.json</code> \u0DC4\u0DD2. \u0D9B\u0DAB\u0DCA\u0DA9\u0DCF\u0D82\u0D9A \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0DDA <b>\u0DC0\u0DB8\u0DCA \u0D8B\u0DA9 \u0D9A\u0DDC\u0DAB\u0DD9\u0DB1\u0DCA</b> \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA (x \u0DAF\u0D9A\u0DD4\u0DAB\u0DA7, y \u0DB4\u0DC4\u0DC5\u0DA7).</p>
`}},datalayout:{id:"datalayout",cat:"data",title:{en:"What data to pass (1): the layout",si:"\u0D9A\u0DD4\u0DB8\u0DB1 \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4\u0DAF (1): layout \u0D91\u0D9A"},html:{en:`

<p>The layout is sent once (<code>GET /api/layout</code>, or the <code>data</code> option). It describes where everything is. All numbers are <b>metres</b>, measured from the <b>top-left corner</b> of the warehouse: x goes right, y goes down.</p>

<svg class="dg" viewBox="0 0 900 330" role="img" aria-label="Coordinates">
<text class="sm" x="60" y="22" data-en="x (metres)" data-si="x (\u0DB8\u0DD3\u0DA7\u0DBB\u0DCA)"></text><path class="ar" d="M60 30H500"/>
<text class="sm" x="8" y="320" data-en="y (m)" data-si="y (m)"></text><path class="ar" d="M44 44V300"/>
<rect class="bg" x="60" y="44" width="440" height="256" rx="3"/><circle cx="60" cy="44" r="5" fill="var(--ink)"/><text class="sm" x="68" y="62" data-en="(0, 0) top-left" data-si="(0, 0) \u0DC0\u0DB8\u0DCA \u0D8B\u0DA9"></text>
<rect class="bb" x="190" y="110" width="144" height="72"/><path class="ln" d="M238 110V182M286 110V182M190 134H334M190 158H334"/><text class="sm" x="190" y="102" data-en="rack: position {x,y}, size {w,h}" data-si="rack: position {x,y}, size {w,h}"></text>
<path class="ln ds" d="M60 110H190M190 44V110"/>
<circle cx="410" cy="236" r="6" fill="#1a8f7a"/><text class="sm" x="420" y="240" data-en="forklift  x=40.2 y=18.5" data-si="forklift  x=40.2 y=18.5"></text>
<rect class="bx" x="530" y="44" width="360" height="256" rx="6"/>
<text class="b" x="546" y="70" data-en="bayList: numbering inside a rack" data-si="bayList: rack \u0D91\u0D9A \u0D87\u0DAD\u0DD4\u0DC5\u0DAD \u0D85\u0D82\u0D9A \u0DAF\u0DD3\u0DB8"></text>
<g transform="translate(560 90)"><rect class="bg" x="0" y="0" width="56" height="34"/><rect class="bg" x="56" y="0" width="56" height="34"/><rect class="bg" x="112" y="0" width="56" height="34"/><rect class="bg" x="168" y="0" width="56" height="34"/><rect class="bg" x="0" y="34" width="56" height="34"/><rect class="bg" x="56" y="34" width="56" height="34"/><rect class="bg" x="112" y="34" width="56" height="34"/><rect class="bg" x="168" y="34" width="56" height="34"/><rect class="bg" x="0" y="68" width="56" height="34"/><rect class="bg" x="56" y="68" width="56" height="34"/><rect class="bg" x="112" y="68" width="56" height="34"/><rect class="bg" x="168" y="68" width="56" height="34"/>
<text class="mid" x="28" y="22">1</text><text class="mid" x="84" y="22">2</text><text class="mid" x="140" y="22">3</text><text class="mid" x="196" y="22">4</text><text class="mid" x="28" y="56">5</text><text class="mid" x="84" y="56">6</text><text class="mid" x="140" y="56">7</text><text class="mid" x="196" y="56">8</text><text class="mid" x="28" y="90">9</text><text class="mid" x="84" y="90">10</text><text class="mid" x="140" y="90">11</text><text class="mid" x="196" y="90">12</text></g>
<text class="sm" x="546" y="214" data-en="grid {cols: 4, rows: 3}  bay {w, h}" data-si="grid {cols: 4, rows: 3}  bay {w, h}"></text>
<text class="sm" x="546" y="234" data-en="bay number = (row - 1) x cols + col" data-si="bay \u0D85\u0D82\u0D9A\u0DBA = (row - 1) x cols + col"></text>
<text class="sm" x="546" y="254" data-en="each bay: 4 shelves x 2 bins = 8 bins" data-si="\u0DC4\u0DD0\u0DB8 bay \u0D91\u0D9A\u0D9A\u0DCA\u0DB8: shelves 4 x bins 2 = bins 8"></text>
<text class="sm" x="546" y="274" data-en="fill key: W1-R03-BY012" data-si="fill key: W1-R03-BY012"></text>
</svg>
<h3><span>Warehouse object</span></h3>
<div class="scroll"><table><tr><th><span>Field</span></th><th><span>Required</span></th><th><span>Meaning</span></th></tr>
<tr><td><code>code</code>, <code>name</code>, <code>floor</code></td><td>yes</td><td><span>"W1", "Production hall 2", "Floor 4".</span></td></tr>
<tr><td><code>size</code> <code>{w,h}</code>, <code>areaM2</code>, <code>shape</code></td><td>yes</td><td><span>Size in metres, area, "rectangle" / "L-shape" ...</span></td></tr>
<tr><td><code>outline</code></td><td>yes</td><td><span>Wall polygon, list of [x, y] points, any shape.</span></td></tr>
<tr><td><code>racks</code></td><td>yes</td><td><span>List of racks (next table).</span></td></tr>
<tr><td><code>totals</code></td><td>yes</td><td><code>{racks, bays, bins, filledBins, emptyBins}</code></td></tr>
<tr><td><code>zones</code>, <code>lanes</code>, <code>docks</code>, <code>spots</code></td><td>yes (<span>may be</span> <code>[]</code>)</td><td><span>Zones, aisles, gates, special spots (chargers, stations).</span></td></tr>
<tr><td><code>parking</code>, <code>restRooms</code>, <code>packStations</code>, <code>cartStands</code></td><td><span>optional</span></td><td><span>Leave them out if you have none.</span></td></tr>
<tr><td><code>country</code></td><td><span>optional</span></td><td><span>"LK", "GB" ... decides keep-left / keep-right.</span></td></tr></table></div>
<h3><span>Rack object</span></h3>
<div class="scroll"><table><tr><th>Field</th><th><span>Meaning</span></th></tr>
<tr><td><code>id</code>, <code>type</code></td><td><span>"R01"; a <code>type</code> from <code>rackTypes</code> (pallet, bulk, shelf, cold ...).</span></td></tr>
<tr><td><code>position</code> <code>{x,y}</code>, <code>size</code> <code>{w,h}</code></td><td><span>Top-left corner and size of the whole rack (m).</span></td></tr>
<tr><td><code>grid</code> <code>{cols,rows}</code>, <code>bay</code> <code>{w,h}</code></td><td><span>Bays across and down, size of one bay (m).</span></td></tr>
<tr><td><code>bays</code>, <code>shelves</code>, <code>bins</code></td><td><span>Totals: cols x rows, bays x 4, shelves x 2.</span></td></tr>
<tr><td><code>bounds</code>, <code>corners</code>, <code>orientation</code>, <code>zone</code></td><td><span>Bounding box <code>{x1,y1,x2,y2,cx,cy}</code>, 4 corners, "horizontal" / "vertical", zone name.</span></td></tr>
<tr><td><code>bayList</code></td><td><span>One entry per bay: <code>{bay, col, row, x, y, w, h}</code> (position in metres). The map draws and clicks bays from this.</span></td></tr></table></div>
<h3><span>The smallest layout that works (tested)</span></h3>
<pre data-lang="js" data-file="layout.js"><code>const myWarehouse = {
  code: 'T1', name: 'Test hall', floor: 'Floor 1',
  size: { w: 40, h: 30 }, areaM2: 1200, shape: 'rectangle',
  outline: [[0, 0], [40, 0], [40, 30], [0, 30]],
  zones: [], lanes: [], docks: [], spots: [],           // required, may be empty
  racks: [{
    id: 'R01', type: 'pallet',
    position: { x: 10, y: 10 }, size: { w: 6, h: 3 },
    grid: { cols: 3, rows: 2 }, bay: { w: 2, h: 1.5 },
    bays: 6, shelves: 24, bins: 48,
    bounds: { x1: 10, y1: 10, x2: 16, y2: 13, cx: 13, cy: 11.5 },
    corners: [[10, 10], [16, 10], [16, 13], [10, 13]],
    orientation: 'horizontal', zone: 'Main',
    bayList: [
      { bay: 1, col: 1, row: 1, x: 10, y: 10,   w: 2, h: 1.5 },
      { bay: 2, col: 2, row: 1, x: 12, y: 10,   w: 2, h: 1.5 },
      { bay: 3, col: 3, row: 1, x: 14, y: 10,   w: 2, h: 1.5 },
      { bay: 4, col: 1, row: 2, x: 10, y: 11.5, w: 2, h: 1.5 },
      { bay: 5, col: 2, row: 2, x: 12, y: 11.5, w: 2, h: 1.5 },
      { bay: 6, col: 3, row: 2, x: 14, y: 11.5, w: 2, h: 1.5 }
    ]
  }],
  totals: { racks: 1, bays: 6, bins: 48, filledBins: 0, emptyBins: 48 }
};
const rackTypes = [{ type: 'pallet', name: 'Pallet rack', color: '#a9bad4' }];
const items = [];   // [{ sku: 'ITM-004', name: 'Tea', ... }]</code></pre>
<div class="note"><span>Aisles (<code>lanes</code>), gates (<code>docks</code>), parking, rest rooms, packing stations and cart stands follow the structure in <code>data/warehouses.json</code> and <code>schema/warehouse.schema.json</code>. The easiest way to get a full layout is to copy the sample file and edit it, or to describe your building in the spec of <code>scripts/generate-data.js</code> (section "Make your own warehouse").</span></div>
<h3><span>Stock colours per bay (<code>/api/fill</code> or <code>map.setFill</code>)</span></h3>
<pre data-lang="js" data-file="fill.js"><code>{ "version": 7,                                 // any number; change it when stock changes
  "bays": {
    "T1-R01-BY001": {                           // warehouse-rack-bay
      "q": 20, "cap": 64,                       // items in the bay / capacity of the bay
      "used": 2,                                // bins that hold something
      "sold": 1, "ret": 0, "adj": 0,            // movements (tooltip)
      "bins": [                                 // 8 bins: S1-BN1, S1-BN2, S2-BN1 ... S4-BN2
        [10, 8, 0, 0, 0, 1],                    // [qty, capacity, sold, returned, 0, hasItem]
        [10, 8, 0, 0, 0, 1], [0, 8, 0, 0, 0, 0], [0, 8, 0, 0, 0, 0],
        [0, 8, 0, 0, 0, 0], [0, 8, 0, 0, 0, 0], [0, 8, 0, 0, 0, 0], [0, 8, 0, 0, 0, 0]
      ],
      "items": [["ITM-004", 20]]                // top items in the bay (tooltip)
    }
  } }</code></pre>
`,si:`


<p>Layout \u0D91\u0D9A \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0D9A\u0DCA \u0DBA\u0DC0\u0DBA\u0DD2 (<code>GET /api/layout</code>, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA <code>data</code> option). \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD \u0D9A\u0DDC\u0DC4\u0DDA\u0DAF\u0DD0\u0DBA\u0DD2 \u0D91\u0DBA\u0DD2\u0DB1\u0DCA \u0D9A\u0DD2\u0DBA\u0DBA\u0DD2. \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DC3\u0D82\u0D9B\u0DCA\u200D\u0DBA\u0DCF <b>\u0DB8\u0DD3\u0DA7\u0DBB\u0DCA</b>, \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0DDA <b>\u0DC0\u0DB8\u0DCA \u0D8B\u0DA9 \u0D9A\u0DDC\u0DAB\u0DD9\u0DB1\u0DCA</b> \u0DB8\u0DD0\u0DB1\u0DDA: x \u0DAF\u0D9A\u0DD4\u0DAB\u0DA7, y \u0DB4\u0DC4\u0DC5\u0DA7.</p>
<svg class="dg" viewBox="0 0 900 330" role="img" aria-label="Coordinates">
<text class="sm" x="60" y="22" data-en="x (metres)" data-si="x (\u0DB8\u0DD3\u0DA7\u0DBB\u0DCA)"></text><path class="ar" d="M60 30H500"/>
<text class="sm" x="8" y="320" data-en="y (m)" data-si="y (m)"></text><path class="ar" d="M44 44V300"/>
<rect class="bg" x="60" y="44" width="440" height="256" rx="3"/><circle cx="60" cy="44" r="5" fill="var(--ink)"/><text class="sm" x="68" y="62" data-en="(0, 0) top-left" data-si="(0, 0) \u0DC0\u0DB8\u0DCA \u0D8B\u0DA9"></text>
<rect class="bb" x="190" y="110" width="144" height="72"/><path class="ln" d="M238 110V182M286 110V182M190 134H334M190 158H334"/><text class="sm" x="190" y="102" data-en="rack: position {x,y}, size {w,h}" data-si="rack: position {x,y}, size {w,h}"></text>
<path class="ln ds" d="M60 110H190M190 44V110"/>
<circle cx="410" cy="236" r="6" fill="#1a8f7a"/><text class="sm" x="420" y="240" data-en="forklift  x=40.2 y=18.5" data-si="forklift  x=40.2 y=18.5"></text>
<rect class="bx" x="530" y="44" width="360" height="256" rx="6"/>
<text class="b" x="546" y="70" data-en="bayList: numbering inside a rack" data-si="bayList: rack \u0D91\u0D9A \u0D87\u0DAD\u0DD4\u0DC5\u0DAD \u0D85\u0D82\u0D9A \u0DAF\u0DD3\u0DB8"></text>
<g transform="translate(560 90)"><rect class="bg" x="0" y="0" width="56" height="34"/><rect class="bg" x="56" y="0" width="56" height="34"/><rect class="bg" x="112" y="0" width="56" height="34"/><rect class="bg" x="168" y="0" width="56" height="34"/><rect class="bg" x="0" y="34" width="56" height="34"/><rect class="bg" x="56" y="34" width="56" height="34"/><rect class="bg" x="112" y="34" width="56" height="34"/><rect class="bg" x="168" y="34" width="56" height="34"/><rect class="bg" x="0" y="68" width="56" height="34"/><rect class="bg" x="56" y="68" width="56" height="34"/><rect class="bg" x="112" y="68" width="56" height="34"/><rect class="bg" x="168" y="68" width="56" height="34"/>
<text class="mid" x="28" y="22">1</text><text class="mid" x="84" y="22">2</text><text class="mid" x="140" y="22">3</text><text class="mid" x="196" y="22">4</text><text class="mid" x="28" y="56">5</text><text class="mid" x="84" y="56">6</text><text class="mid" x="140" y="56">7</text><text class="mid" x="196" y="56">8</text><text class="mid" x="28" y="90">9</text><text class="mid" x="84" y="90">10</text><text class="mid" x="140" y="90">11</text><text class="mid" x="196" y="90">12</text></g>
<text class="sm" x="546" y="214" data-en="grid {cols: 4, rows: 3}  bay {w, h}" data-si="grid {cols: 4, rows: 3}  bay {w, h}"></text>
<text class="sm" x="546" y="234" data-en="bay number = (row - 1) x cols + col" data-si="bay \u0D85\u0D82\u0D9A\u0DBA = (row - 1) x cols + col"></text>
<text class="sm" x="546" y="254" data-en="each bay: 4 shelves x 2 bins = 8 bins" data-si="\u0DC4\u0DD0\u0DB8 bay \u0D91\u0D9A\u0D9A\u0DCA\u0DB8: shelves 4 x bins 2 = bins 8"></text>
<text class="sm" x="546" y="274" data-en="fill key: W1-R03-BY012" data-si="fill key: W1-R03-BY012"></text>
</svg>
<h3><span>Warehouse object \u0D91\u0D9A</span></h3>
<div class="scroll"><table><tr><th><span>Field</span></th><th><span>\u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA\u0DAF</span></th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>code</code>, <code>name</code>, <code>floor</code></td><td>yes</td><td><span>"W1", "Production hall 2", "Floor 4".</span></td></tr>
<tr><td><code>size</code> <code>{w,h}</code>, <code>areaM2</code>, <code>shape</code></td><td>yes</td><td><span>\u0DB8\u0DD3\u0DA7\u0DBB\u0DCA \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA, \u0DC0\u0DBB\u0DCA\u0D9C\u0DB5\u0DBD\u0DBA, "rectangle" / "L-shape" ...</span></td></tr>
<tr><td><code>outline</code></td><td>yes</td><td><span>\u0DB6\u0DD2\u0DAD\u0DCA\u0DAD\u0DD2 \u0DB6\u0DC4\u0DD4\u0D85\u0DC3\u0DCA\u200D\u0DBB\u0DBA, [x, y] \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0\u0D9A\u0DCA, \u0D95\u0DB1\u0DD1\u0DB8 \u0DC4\u0DD0\u0DA9\u0DBA\u0D9A\u0DCA.</span></td></tr>
<tr><td><code>racks</code></td><td>yes</td><td><span>Racks \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0 (\u0D8A\u0DC5\u0D9F \u0DC0\u0D9C\u0DD4\u0DC0).</span></td></tr>
<tr><td><code>totals</code></td><td>yes</td><td><code>{racks, bays, bins, filledBins, emptyBins}</code></td></tr>
<tr><td><code>zones</code>, <code>lanes</code>, <code>docks</code>, <code>spots</code></td><td>yes (<span>\u0DC4\u0DD2\u0DC3\u0DCA \u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A</span> <code>[]</code>)</td><td><span>Zones, aisles, gates, \u0DC0\u0DD2\u0DC1\u0DDA\u0DC2 \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1 (chargers, stations).</span></td></tr>
<tr><td><code>parking</code>, <code>restRooms</code>, <code>packStations</code>, <code>cartStands</code></td><td><span>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4</span></td><td><span>\u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA \u0D85\u0DAD\u0DCA\u0DC4\u0DBB\u0DD2\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>country</code></td><td><span>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4</span></td><td><span>"LK", "GB" ... \u0DC0\u0DB8\u0DCA / \u0DAF\u0D9A\u0DD4\u0DAB\u0DD4 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD \u0DAD\u0DD3\u0DBB\u0DAB\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr></table></div>
<h3><span>Rack object \u0D91\u0D9A</span></h3>
<div class="scroll"><table><tr><th>Field</th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>id</code>, <code>type</code></td><td><span>"R01"; <code>rackTypes</code> \u0DC4\u0DD2 <code>type</code> \u0D91\u0D9A\u0D9A\u0DCA (pallet, bulk, shelf, cold ...).</span></td></tr>
<tr><td><code>position</code> <code>{x,y}</code>, <code>size</code> <code>{w,h}</code></td><td><span>\u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB rack \u0D91\u0D9A\u0DDA \u0DC0\u0DB8\u0DCA \u0D8B\u0DA9 \u0D9A\u0DDC\u0DAB \u0DC3\u0DC4 \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA (m).</span></td></tr>
<tr><td><code>grid</code> <code>{cols,rows}</code>, <code>bay</code> <code>{w,h}</code></td><td><span>\u0DC4\u0DBB\u0DC4\u0DCF \u0DC3\u0DC4 \u0DB4\u0DC4\u0DC5\u0DA7 bays \u0D9C\u0DAB\u0DB1, bay \u0D91\u0D9A\u0D9A \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA (m).</span></td></tr>
<tr><td><code>bays</code>, <code>shelves</code>, <code>bins</code></td><td><span>\u0D91\u0D9A\u0DAD\u0DD4: cols x rows, bays x 4, shelves x 2.</span></td></tr>
<tr><td><code>bounds</code>, <code>corners</code>, <code>orientation</code>, <code>zone</code></td><td><span>Bounding box <code>{x1,y1,x2,y2,cx,cy}</code>, \u0D9A\u0DDC\u0DB1\u0DCA 4, "horizontal" / "vertical", zone \u0DB1\u0DB8.</span></td></tr>
<tr><td><code>bayList</code></td><td><span>\u0DC4\u0DD0\u0DB8 bay \u0D91\u0D9A\u0D9A\u0DA7\u0DB8 \u0D91\u0D9A\u0DCA entry \u0D91\u0D9A\u0D9A\u0DCA: <code>{bay, col, row, x, y, w, h}</code> (\u0DC3\u0DCA\u0DAE\u0DCF\u0DB1\u0DBA \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA). \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 bays \u0D87\u0DB3\u0DD3\u0DB8 \u0DC3\u0DC4 click \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 \u0DB8\u0DD9\u0DBA\u0DD2\u0DB1\u0DCA.</span></td></tr></table></div>
<h3><span>\u0DC0\u0DD0\u0DA9 \u0D9A\u0DBB\u0DB1 \u0D9A\u0DD4\u0DA9\u0DCF\u0DB8 layout \u0D91\u0D9A (\u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5)</span></h3>
<pre data-lang="js" data-file="layout.js"><code>const myWarehouse = {
  code: 'T1', name: 'Test hall', floor: 'Floor 1',
  size: { w: 40, h: 30 }, areaM2: 1200, shape: 'rectangle',
  outline: [[0, 0], [40, 0], [40, 30], [0, 30]],
  zones: [], lanes: [], docks: [], spots: [],           // required, may be empty
  racks: [{
    id: 'R01', type: 'pallet',
    position: { x: 10, y: 10 }, size: { w: 6, h: 3 },
    grid: { cols: 3, rows: 2 }, bay: { w: 2, h: 1.5 },
    bays: 6, shelves: 24, bins: 48,
    bounds: { x1: 10, y1: 10, x2: 16, y2: 13, cx: 13, cy: 11.5 },
    corners: [[10, 10], [16, 10], [16, 13], [10, 13]],
    orientation: 'horizontal', zone: 'Main',
    bayList: [
      { bay: 1, col: 1, row: 1, x: 10, y: 10,   w: 2, h: 1.5 },
      { bay: 2, col: 2, row: 1, x: 12, y: 10,   w: 2, h: 1.5 },
      { bay: 3, col: 3, row: 1, x: 14, y: 10,   w: 2, h: 1.5 },
      { bay: 4, col: 1, row: 2, x: 10, y: 11.5, w: 2, h: 1.5 },
      { bay: 5, col: 2, row: 2, x: 12, y: 11.5, w: 2, h: 1.5 },
      { bay: 6, col: 3, row: 2, x: 14, y: 11.5, w: 2, h: 1.5 }
    ]
  }],
  totals: { racks: 1, bays: 6, bins: 48, filledBins: 0, emptyBins: 48 }
};
const rackTypes = [{ type: 'pallet', name: 'Pallet rack', color: '#a9bad4' }];
const items = [];   // [{ sku: 'ITM-004', name: 'Tea', ... }]</code></pre>
<div class="note"><span>Aisles (<code>lanes</code>), gates (<code>docks</code>), parking, rest rooms, packing stations \u0DC3\u0DC4 cart stands <code>data/warehouses.json</code> \u0DC3\u0DC4 <code>schema/warehouse.schema.json</code> \u0DC4\u0DD2 \u0DC0\u0DCA\u200D\u0DBA\u0DD4\u0DC4\u0DBA \u0D85\u0DB1\u0DD4\u0D9C\u0DB8\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2. \u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB layout \u0D91\u0D9A\u0D9A\u0DCA \u0DBD\u0DB6\u0DCF \u0D9C\u0DD0\u0DB1\u0DD3\u0DB8\u0DA7 \u0DB4\u0DC4\u0DC3\u0DD4\u0DB8 \u0D9A\u0DCA\u200D\u0DBB\u0DB8\u0DBA \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0 copy \u0D9A\u0DBB \u0DC3\u0D82\u0DC3\u0DCA\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA \u0D94\u0DB6\u0DDA \u0D9C\u0DDC\u0DA9\u0DB1\u0DD0\u0D9C\u0DD2\u0DBD\u0DCA\u0DBD <code>scripts/generate-data.js</code> \u0DC4\u0DD2 spec \u0D91\u0D9A\u0DDA \u0DC0\u0DD2\u0DC3\u0DCA\u0DAD\u0DBB \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 ("Make your own warehouse" \u0D9A\u0DDC\u0DA7\u0DC3).</span></div>
<h3><span>Bay \u0D91\u0D9A\u0D9A\u0DA7 \u0DAD\u0DDC\u0D9C \u0DC0\u0DBB\u0DCA\u0DAB (<code>/api/fill</code> \u0DC4\u0DDD <code>map.setFill</code>)</span></h3>
<pre data-lang="js" data-file="fill.js"><code>{ "version": 7,                                 // any number; change it when stock changes
  "bays": {
    "T1-R01-BY001": {                           // warehouse-rack-bay
      "q": 20, "cap": 64,                       // items in the bay / capacity of the bay
      "used": 2,                                // bins that hold something
      "sold": 1, "ret": 0, "adj": 0,            // movements (tooltip)
      "bins": [                                 // 8 bins: S1-BN1, S1-BN2, S2-BN1 ... S4-BN2
        [10, 8, 0, 0, 0, 1],                    // [qty, capacity, sold, returned, 0, hasItem]
        [10, 8, 0, 0, 0, 1], [0, 8, 0, 0, 0, 0], [0, 8, 0, 0, 0, 0],
        [0, 8, 0, 0, 0, 0], [0, 8, 0, 0, 0, 0], [0, 8, 0, 0, 0, 0], [0, 8, 0, 0, 0, 0]
      ],
      "items": [["ITM-004", 20]]                // top items in the bay (tooltip)
    }
  } }</code></pre>
`}},live:{id:"live",cat:"data",title:{en:"What data to pass (2): live data, and how live works",si:"\u0D9A\u0DD4\u0DB8\u0DB1 \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4\u0DAF (2): \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DC4 live \u0D9A\u0DCA\u200D\u0DBB\u0DD2\u0DBA\u0DCF \u0D9A\u0DBB\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA"},html:{en:`

<svg class="dg" viewBox="0 0 900 370" role="img" aria-label="Live data flow">
<rect class="am" x="30" y="14" width="190" height="40" rx="5"/><text class="b mid" x="125" y="39" data-en="Your system" data-si="\u0D94\u0DB6\u0DDA \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA"></text>
<rect class="gg" x="355" y="14" width="190" height="40" rx="5"/><text class="b mid" x="450" y="39">Server</text>
<rect class="bb" x="680" y="14" width="190" height="40" rx="5"/><text class="b mid" x="775" y="39" data-en="Map (browser)" data-si="\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 (browser)"></text>
<path class="ln ds" d="M125 54V360M450 54V360M775 54V360"/>
<path class="ar" d="M125 92H448"/><text class="sm mid" x="287" y="84">POST /api/live  { vehicles, workers }</text>
<rect class="bx" x="462" y="108" width="200" height="40" rx="4"/><text class="sm" x="470" y="126" data-en="merge into state; simulation" data-si="state \u0D91\u0D9A\u0DA7 \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2; simulation"></text><text class="sm" x="470" y="140" data-en="ticks every 250 ms" data-si="\u0DB8\u0DD2\u0DBD\u0DD2 \u0DAD\u0DAD\u0DCA.250\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA tick"></text>
<path class="ar" d="M452 190H773"/><text class="sm mid" x="612" y="170" data-en="SSE snapshot, every 1 second" data-si="SSE snapshot, \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA"></text><text class="sm mid" x="612" y="184">{ vehicles, workers, carts, gates, picks, alerts, fillVer }</text>
<rect class="bx" x="560" y="206" width="212" height="40" rx="4"/><text class="sm" x="568" y="224" data-en="map.update(snapshot): markers" data-si="map.update(snapshot): markers"></text><text class="sm" x="568" y="238" data-en="glide to the new place (1 s)" data-si="\u0D85\u0DBD\u0DD4\u0DAD\u0DCA \u0DAD\u0DD0\u0DB1\u0DA7 \u0DC3\u0DD4\u0DB8\u0DA7\u0DC0 \u0DBA\u0DBA\u0DD2 (\u0DAD\u0DAD\u0DCA.1)"></text>
<path class="ar ds" d="M773 282H452"/><text class="sm mid" x="612" y="274" data-en="GET /api/fill  (only when fillVer changed)" data-si="GET /api/fill  (fillVer \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0DD2)"></text>
<path class="ar" d="M452 326H773"/><text class="sm mid" x="612" y="318" data-en="stock level of every bay" data-si="\u0DC4\u0DD0\u0DB8 bay \u0D91\u0D9A\u0D9A\u0DB8 \u0DAD\u0DDC\u0D9C \u0DB8\u0DA7\u0DCA\u0DA7\u0DB8"></text><text class="sm mid" x="612" y="344" data-en="bays are recoloured" data-si="bays \u0DB1\u0DD0\u0DC0\u0DAD \u0DB4\u0DCF\u0DA7 \u0DC0\u0DDA"></text>
</svg>
<h3><span>How live works, step by step</span></h3>
<ol class="steps">
<li><span>The map loads the layout (<code>GET /api/layout</code>), opens a stream (<code>EventSource</code> on <code>/api/stream?warehouse=W1</code>) and loads the bay colours (<code>GET /api/fill</code>).</span></li>
<li><span>Your systems send changes to the server whenever they happen (<code>POST</code>). The server keeps the latest state in memory.</span></li>
<li><span>Every second the server sends one <b>snapshot</b> (the whole picture) to every open map. The map moves the markers; the 1 second glide makes the motion smooth even though positions arrive once a second.</span></li>
<li><span>When stock changes, <code>fillVer</code> in the snapshot goes up. The map sees it and fetches <code>/api/fill</code> again, so only then the bays are recoloured.</span></li>
<li><span>If the stream breaks, the Live line turns grey and says <b>Offline</b>; the browser reconnects by itself and it turns red again.</span></li>
</ol>
<h3><span>The snapshot (what the map reads)</span></h3>
<div class="scroll"><table><tr><th><span>Key</span></th><th><span>Type</span></th><th><span>Meaning</span></th></tr>
<tr><td><code>warehouse</code></td><td>string</td><td><span>Warehouse code the data belongs to.</span></td></tr>
<tr><td><code>vehicles[]</code></td><td>array</td><td><span>Forklifts and robots (row below).</span></td></tr>
<tr><td><code>workers[]</code></td><td>array</td><td><span>Employees on foot (same row format). A driving employee is not listed; he is the forklift.</span></td></tr>
<tr><td><code>carts[]</code></td><td>array</td><td><code>{id, code, name, x, y, hx, hy, status, stand, userName, task}</code> <span>status "stand" or "in-use"; hx, hy = direction.</span></td></tr>
<tr><td><code>gates[]</code></td><td>array</td><td><code>{id, type, trucks, pallets, queue, status, reason, lastTs}</code> <span>status "open" | "busy" | "closed".</span></td></tr>
<tr><td><code>picks[]</code></td><td>array</td><td><code>{id, sku, item, qty, bay, status, vehicleId, doneAt}</code> <span>status pending / assigned / picking / delivering / packing / dispatching / done. The map draws pending, assigned, picking (and done for 4 s) on the bay.</span></td></tr>
<tr><td><code>alerts[]</code></td><td>array</td><td><code>{id, vehicleId, msg, x, y}</code></td></tr>
<tr><td><code>traffic</code></td><td>object</td><td><code>{country, leftHand}</code> <span>1 = keep left, 0 = keep right.</span></td></tr>
<tr><td><code>stats</code></td><td>object</td><td><code>{employees, ...}</code> <span>the number on the Employees pill.</span></td></tr>
<tr><td><code>fillVer</code></td><td>number</td><td><span>Change it when stock changed.</span></td></tr></table></div>
<h3><span>A vehicle or worker row</span></h3>
<div class="scroll"><table><tr><th><span>Field</span></th><th><span>Required</span></th><th><span>Meaning</span></th></tr>
<tr><td><code>id</code></td><td>yes</td><td><span>Unique text. The same id moves the same marker.</span></td></tr>
<tr><td><code>x</code>, <code>y</code></td><td>yes</td><td><span>Metres from the top-left corner. Rows without numbers are ignored.</span></td></tr>
<tr><td><code>type</code></td><td>-</td><td><span>"forklift" or "agv" (robot).</span></td></tr>
<tr><td><code>status</code></td><td>-</td><td><span>"parked" / "idle" = grey, "waiting" = orange, anything else (for example "to-pick", "working") = dark.</span></td></tr>
<tr><td><code>code</code>, <code>name</code></td><td>-</td><td><span>Shown in the tooltip and the lists, e.g. "FL-03", "Forklift 03".</span></td></tr>
<tr><td><code>label</code></td><td>-</td><td><span>Small number beside the marker (usually the quantity).</span></td></tr>
<tr><td><code>task</code></td><td>-</td><td><code>{sku, item, qty, location, step, status}</code> <span>shown in the tooltip (no task = "Load: Empty").</span></td></tr>
<tr><td><code>battery</code>, <code>state</code>, <code>mode</code>, <code>model</code></td><td>-</td><td><span>Robot details (battery 0-100).</span></td></tr>
<tr><td><code>heading</code></td><td>-</td><td><span>Direction of travel in degrees (0 = up, 90 = right). Used by drive mode.</span></td></tr>
<tr><td><code>next</code>, <code>queue</code>, <code>carrying</code></td><td>-</td><td><span>The next item to pick, the rest of the batch, items already collected (see "Route line, next pick, batches and drive mode").</span></td></tr>
<tr><td><code>route</code>, <code>distanceM</code>, <code>etaSeconds</code></td><td>-</td><td><span>The line to draw (<code>[[x, y], ...]</code> metres), its length and the time it takes.</span></td></tr>
<tr><td><code>operator</code></td><td>-</td><td><code>{code, name, role, shift}</code> <span>driver of a forklift (name is drawn under it).</span></td></tr>
<tr><td><code>alert</code>, <code>alertMsg</code></td><td>-</td><td><span><code>true</code> shows a red alert badge and lists it in the Alerts pill.</span></td></tr></table></div>

<h3><span>Send entities: <code>POST /api/live</code></span></h3>
<pre data-lang="http"><code>POST /api/live
{
  "warehouse": "W1",
  "vehicles": [
    { "id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "status": "to-pick",
      "code": "FL-77", "name": "Forklift 77", "label": 12,
      "task": { "sku": "ITM-004", "item": "Tea", "qty": 12, "location": "W1-R03-BY012", "step": "Going to pick" } },
    { "id": "AGV-9", "type": "agv", "x": 10, "y": 9.5, "battery": 72, "state": "In fleet",
      "mode": "Automatic", "model": "MG-T12", "alert": true, "alertMsg": "Low battery" }
  ],
  "workers": [ { "id": "E-5", "x": 12, "y": 9.5, "code": "EMP-5", "name": "A. Perera", "status": "to-pick" } ],
  "remove": [ "OLD-1" ]
}</code></pre>
<ul><li>Send only what changed, as often as you like (every 1-5 seconds is plenty). Each call updates the rows with the same <code>id</code> and adds new ones.</li><li>Pushed rows are <b>not simulated</b>: they stay exactly where you put them until you push a new position or list the id in <code>remove</code>. There is no automatic time-out, so send <code>remove</code> when a vehicle leaves.</li><li>The reply is <code>{"ok": true, "stats": {...}}</code>. An unknown warehouse gives HTTP 404.</li></ul>

<h3><span>Other things you can send</span></h3>
<pre data-lang="http"><code>POST /api/picks            // create an order (the server finds the bins)
{ "warehouse": "W1", "sku": "ITM-004", "qty": 15 }

POST /api/movements        // stock change in one bin
{ "code": "W1-R01-BY001-S1-BN1", "type": "return", "qty": 3 }   // return | adjust | sale | receive

POST /api/gates/events     // gate counters, queue, open / closed (with a reason)
{ "gate": "W1-OUT-2", "trucks": 1, "pallets": 12, "queue": 2, "status": "closed", "reason": "Dock leveller under repair" }

POST /api/fleet            // how many employees, forklifts, robots, carts
{ "warehouse": "W1", "employees": 45, "forklifts": 20, "robots": 6, "carts": 16 }</code></pre>
<p>Errors are plain JSON, for example <code>409 {"error":"not enough stock"}</code> or <code>400 {"error":"type (return|adjust|sale|receive) and non-zero qty required"}</code>. A stock movement raises <code>fillVer</code>, so every map recolours that bay within a second.</p>

<h3><span>Send data from your own code</span></h3>
<pre data-lang="js" data-file="push-live.js"><code>// Node 18+ (fetch is built in): push the position of every vehicle once a second
const BASE = 'http://127.0.0.1:5173';

async function pushPositions() {
  const rows = await readFromYourSystem();          // [{ id, x, y, type, ... }] in metres
  await fetch(BASE + '/api/live', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ warehouse: 'W1', vehicles: rows })
  });
}
setInterval(() =&gt; pushPositions().catch(console.error), 1000);</code></pre>
<pre data-lang="term"><code># PowerShell
> Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5173/api/live -ContentType "application/json" -Body '{"warehouse":"W1","vehicles":[{"id":"FL-77","type":"forklift","x":40,"y":18}]}'
ok stats
-- -----
True @{employees=50; drivers=0; workers=50; vehicles=31; alerts=3; ...}

# curl
> curl -X POST http://127.0.0.1:5173/api/live -H "Content-Type: application/json" -d "{\\"warehouse\\":\\"W1\\",\\"vehicles\\":[{\\"id\\":\\"FL-77\\",\\"type\\":\\"forklift\\",\\"x\\":40,\\"y\\":18}]}"</code></pre>
<h3><span>Use only your own data</span></h3>
<p>Start the server in <b>external mode</b>: <code>MODE=external npm start</code>. Nothing is simulated any more (no employees, vehicles, orders, stock changes or gate traffic), so the map shows exactly what you send. All settings, the API key and saved data are in the section <a href="#/operate/server">Server settings</a>.</p>

`,si:`

<svg class="dg" viewBox="0 0 900 370" role="img" aria-label="Live data flow">
<rect class="am" x="30" y="14" width="190" height="40" rx="5"/><text class="b mid" x="125" y="39" data-en="Your system" data-si="\u0D94\u0DB6\u0DDA \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA"></text>
<rect class="gg" x="355" y="14" width="190" height="40" rx="5"/><text class="b mid" x="450" y="39">Server</text>
<rect class="bb" x="680" y="14" width="190" height="40" rx="5"/><text class="b mid" x="775" y="39" data-en="Map (browser)" data-si="\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 (browser)"></text>
<path class="ln ds" d="M125 54V360M450 54V360M775 54V360"/>
<path class="ar" d="M125 92H448"/><text class="sm mid" x="287" y="84">POST /api/live  { vehicles, workers }</text>
<rect class="bx" x="462" y="108" width="200" height="40" rx="4"/><text class="sm" x="470" y="126" data-en="merge into state; simulation" data-si="state \u0D91\u0D9A\u0DA7 \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2; simulation"></text><text class="sm" x="470" y="140" data-en="ticks every 250 ms" data-si="\u0DB8\u0DD2\u0DBD\u0DD2 \u0DAD\u0DAD\u0DCA.250\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA tick"></text>
<path class="ar" d="M452 190H773"/><text class="sm mid" x="612" y="170" data-en="SSE snapshot, every 1 second" data-si="SSE snapshot, \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA"></text><text class="sm mid" x="612" y="184">{ vehicles, workers, carts, gates, picks, alerts, fillVer }</text>
<rect class="bx" x="560" y="206" width="212" height="40" rx="4"/><text class="sm" x="568" y="224" data-en="map.update(snapshot): markers" data-si="map.update(snapshot): markers"></text><text class="sm" x="568" y="238" data-en="glide to the new place (1 s)" data-si="\u0D85\u0DBD\u0DD4\u0DAD\u0DCA \u0DAD\u0DD0\u0DB1\u0DA7 \u0DC3\u0DD4\u0DB8\u0DA7\u0DC0 \u0DBA\u0DBA\u0DD2 (\u0DAD\u0DAD\u0DCA.1)"></text>
<path class="ar ds" d="M773 282H452"/><text class="sm mid" x="612" y="274" data-en="GET /api/fill  (only when fillVer changed)" data-si="GET /api/fill  (fillVer \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0DD2)"></text>
<path class="ar" d="M452 326H773"/><text class="sm mid" x="612" y="318" data-en="stock level of every bay" data-si="\u0DC4\u0DD0\u0DB8 bay \u0D91\u0D9A\u0D9A\u0DB8 \u0DAD\u0DDC\u0D9C \u0DB8\u0DA7\u0DCA\u0DA7\u0DB8"></text><text class="sm mid" x="612" y="344" data-en="bays are recoloured" data-si="bays \u0DB1\u0DD0\u0DC0\u0DAD \u0DB4\u0DCF\u0DA7 \u0DC0\u0DDA"></text>
</svg>
<h3><span>Live \u0D9A\u0DCA\u200D\u0DBB\u0DD2\u0DBA\u0DCF \u0D9A\u0DBB\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA, \u0DB4\u0DD2\u0DBA\u0DC0\u0DBB\u0DD9\u0DB1\u0DCA \u0DB4\u0DD2\u0DBA\u0DC0\u0DBB</span></h3>
<ol class="steps">
<li><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 layout \u0D91\u0D9A load \u0D9A\u0DBB\u0DBA\u0DD2 (<code>GET /api/layout</code>), stream \u0D91\u0D9A\u0D9A\u0DCA \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DBA\u0DD2 (<code>/api/stream?warehouse=W1</code> \u0DB8\u0DAD <code>EventSource</code>) \u0DC3\u0DC4 bay \u0DC0\u0DBB\u0DCA\u0DAB load \u0D9A\u0DBB\u0DBA\u0DD2 (<code>GET /api/fill</code>).</span></li>
<li><span>\u0D94\u0DB6\u0DDA \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2 \u0DC0\u0DD9\u0DB1\u0DC3\u0D9A\u0DCA \u0DC3\u0DD2\u0DAF\u0DD4\u0DC0\u0DB1 \u0DC0\u0DD2\u0DA7\u0DB8 server \u0D91\u0D9A\u0DA7 \u0DBA\u0DC0\u0DBA\u0DD2 (<code>POST</code>). Server \u0D91\u0D9A \u0D85\u0DBD\u0DD4\u0DAD\u0DCA\u0DB8 state \u0D91\u0D9A \u0DB8\u0DAD\u0D9A\u0DBA\u0DDA \u0DAD\u0DB6\u0DBA\u0DD2.</span></li>
<li><span>\u0DC3\u0DD1\u0DB8 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DB8 server \u0D91\u0D9A \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0DC3\u0DD1\u0DB8 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0D9A\u0DA7\u0DB8 \u0D91\u0D9A <b>snapshot</b> \u0D91\u0D9A\u0D9A\u0DCA (\u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB \u0DBB\u0DD6\u0DB4\u0DBA) \u0DBA\u0DC0\u0DBA\u0DD2. \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 markers \u0DA0\u0DBD\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2; \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1 \u0DBD\u0DD0\u0DB6\u0DD4\u0DAB\u0DAD\u0DCA \u0DAD\u0DAD\u0DCA.1 \u0D9A \u0DC3\u0DD4\u0DB8\u0DA7 \u0D9C\u0DB8\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF \u0DA0\u0DBD\u0DB1\u0DBA \u0DC3\u0DD4\u0DB8\u0DA7\u0DC0 \u0DB4\u0DD9\u0DB1\u0DDA.</span></li>
<li><span>\u0DAD\u0DDC\u0D9C\u0DBA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7 snapshot \u0DC4\u0DD2 <code>fillVer</code> \u0DC0\u0DD0\u0DA9\u0DD2 \u0DC0\u0DDA. \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D91\u0DBA \u0DAF\u0DD0\u0D9A \u0DB1\u0DD0\u0DC0\u0DAD <code>/api/fill</code> \u0DBD\u0DB6\u0DCF\u0D9C\u0DB1\u0DD3; \u0D91\u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA bays \u0DB1\u0DD0\u0DC0\u0DAD \u0DB4\u0DCF\u0DA7 \u0DC0\u0DDA.</span></li>
<li><span>Stream \u0D91\u0D9A \u0D9A\u0DD0\u0DA9\u0DD4\u0DAB\u0DDC\u0DAD\u0DCA Live \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA \u0D85\u0DC5\u0DD4 \u0DC0\u0DD3 <b>Offline</b> \u0DBA\u0DBA\u0DD2; browser \u0D91\u0D9A \u0DAD\u0DB8\u0DB1\u0DCA\u0DB8 \u0DB1\u0DD0\u0DC0\u0DAD \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0 \u0DC0\u0DD3 \u0D91\u0DBA \u0DB1\u0DD0\u0DC0\u0DAD \u0DBB\u0DAD\u0DD4 \u0DC0\u0DDA.</span></li>
</ol>
<h3><span>Snapshot \u0D91\u0D9A (\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D9A\u0DD2\u0DBA\u0DC0\u0DB1 \u0DAF\u0DDA)</span></h3>
<div class="scroll"><table><tr><th><span>Key</span></th><th><span>\u0DC0\u0DBB\u0DCA\u0D9C\u0DBA</span></th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>warehouse</code></td><td>string</td><td><span>\u0DAF\u0DAD\u0DCA\u0DAD \u0D85\u0DBA\u0DAD\u0DCA \u0D9C\u0DB6\u0DA9\u0DCF \u0D9A\u0DDA\u0DAD\u0DBA.</span></td></tr>
<tr><td><code>vehicles[]</code></td><td>array</td><td><span>Forklifts \u0DC3\u0DC4 robots (\u0DB4\u0DC4\u0DAD \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA).</span></td></tr>
<tr><td><code>workers[]</code></td><td>array</td><td><span>\u0DB4\u0DBA\u0DD2\u0DB1\u0DCA \u0DBA\u0DB1 \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA (\u0D91\u0DB8 \u0DB4\u0DDA\u0DC5\u0DD2 \u0D86\u0D9A\u0DD8\u0DAD\u0DD2\u0DBA). \u0DBB\u0DD2\u0DBA \u0DB4\u0DAF\u0DC0\u0DB1 \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0D9C\u0DAD \u0DB1\u0DDC\u0DC0\u0DDA; \u0D94\u0DC4\u0DD4 forklift \u0D91\u0D9A\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>carts[]</code></td><td>array</td><td><code>{id, code, name, x, y, hx, hy, status, stand, userName, task}</code> <span>status "stand" \u0DC4\u0DDD "in-use"; hx, hy = \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0.</span></td></tr>
<tr><td><code>gates[]</code></td><td>array</td><td><code>{id, type, trucks, pallets, queue, status, reason, lastTs}</code> <span>status "open" | "busy" | "closed".</span></td></tr>
<tr><td><code>picks[]</code></td><td>array</td><td><code>{id, sku, item, qty, bay, status, vehicleId, doneAt}</code> <span>status pending / assigned / picking / delivering / packing / dispatching / done. \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 pending, assigned, picking (\u0DC3\u0DC4 done \u0DAD\u0DAD\u0DCA.4\u0D9A\u0DCA) bay \u0D91\u0D9A \u0DB8\u0DAD \u0D85\u0DB3\u0DD2\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>alerts[]</code></td><td>array</td><td><code>{id, vehicleId, msg, x, y}</code></td></tr>
<tr><td><code>traffic</code></td><td>object</td><td><code>{country, leftHand}</code> <span>1 = \u0DC0\u0DB8\u0DD9\u0DB1\u0DCA, 0 = \u0DAF\u0D9A\u0DD4\u0DAB\u0DD9\u0DB1\u0DCA.</span></td></tr>
<tr><td><code>stats</code></td><td>object</td><td><code>{employees, ...}</code> <span>\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA pill \u0D91\u0D9A\u0DDA \u0D85\u0D82\u0D9A\u0DBA.</span></td></tr>
<tr><td><code>fillVer</code></td><td>number</td><td><span>\u0DAD\u0DDC\u0D9C\u0DBA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7 \u0DB8\u0DD9\u0DBA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr></table></div>
<h3><span>Vehicle \u0DC4\u0DDD worker \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0D9A\u0DCA</span></h3>
<div class="scroll"><table><tr><th><span>Field</span></th><th><span>\u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA\u0DAF</span></th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>id</code></td><td>yes</td><td><span>\u0D85\u0DAF\u0DCA\u0DC0\u0DD2\u0DAD\u0DD3\u0DBA text. \u0D91\u0D9A\u0DB8 id \u0D91\u0D9A \u0D91\u0D9A\u0DB8 marker \u0D91\u0D9A \u0DA0\u0DBD\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>x</code>, <code>y</code></td><td>yes</td><td><span>\u0DC0\u0DB8\u0DCA \u0D8B\u0DA9 \u0D9A\u0DDC\u0DAB\u0DD9\u0DB1\u0DCA \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA. \u0D85\u0D82\u0D9A \u0DB1\u0DD0\u0DAD\u0DD2 \u0DB4\u0DDA\u0DC5\u0DD2 \u0DB1\u0DDC\u0DC3\u0DBD\u0D9A\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>type</code></td><td>-</td><td><span>"forklift" \u0DC4\u0DDD "agv" (robot).</span></td></tr>
<tr><td><code>status</code></td><td>-</td><td><span>"parked" / "idle" = \u0D85\u0DC5\u0DD4, "waiting" = \u0DAD\u0DD0\u0DB9\u0DD2\u0DBD\u0DD2, \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0D95\u0DB1\u0DD1\u0DB8 \u0D91\u0D9A\u0D9A\u0DCA (\u0D8B\u0DAF\u0DCF: "to-pick", "working") = \u0DAD\u0DAF.</span></td></tr>
<tr><td><code>code</code>, <code>name</code></td><td>-</td><td><span>Tooltip \u0DC3\u0DC4 \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4 \u0DC0\u0DBD \u0DB4\u0DD9\u0DB1\u0DDA, \u0D8B\u0DAF\u0DCF: "FL-03", "Forklift 03".</span></td></tr>
<tr><td><code>label</code></td><td>-</td><td><span>Marker \u0D91\u0D9A \u0DC5\u0D9F \u0D9A\u0DD4\u0DA9\u0DCF \u0D85\u0D82\u0D9A\u0DBA (\u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA\u0DBA\u0DD9\u0DB1\u0DCA \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA).</span></td></tr>
<tr><td><code>task</code></td><td>-</td><td><code>{sku, item, qty, location, step, status}</code> <span>Tooltip \u0D91\u0D9A\u0DDA \u0DB4\u0DD9\u0DB1\u0DDA (task \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA "Load: Empty").</span></td></tr>
<tr><td><code>battery</code>, <code>state</code>, <code>mode</code>, <code>model</code></td><td>-</td><td><span>Robot \u0DC0\u0DD2\u0DC3\u0DCA\u0DAD\u0DBB (battery 0-100).</span></td></tr>
<tr><td><code>heading</code></td><td>-</td><td><span>\u0D9C\u0DB8\u0DB1\u0DCA \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0 \u0D85\u0D82\u0DC1\u0D9A \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA (0 = \u0D89\u0DC4\u0DC5\u0DA7, 90 = \u0DAF\u0D9A\u0DD4\u0DAB\u0DA7). Drive mode \u0D91\u0D9A \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td><code>next</code>, <code>queue</code>, <code>carrying</code></td><td>-</td><td><span>\u0D8A\u0DC5\u0D9F\u0DA7 pick \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 item \u0D91\u0D9A, batch \u0D91\u0D9A\u0DDA \u0D89\u0DAD\u0DD2\u0DBB\u0DD2\u0DBA, \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DC5 items ("Route line, \u0D8A\u0DC5\u0D9F pick \u0D91\u0D9A, batches \u0DC3\u0DC4 drive mode" \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1).</span></td></tr>
<tr><td><code>route</code>, <code>distanceM</code>, <code>etaSeconds</code></td><td>-</td><td><span>\u0D85\u0DB3\u0DD2\u0DB1\u0DCA\u0DB1 \u0D95\u0DB1 \u0DBB\u0DDA\u0D9B\u0DCF\u0DC0 (<code>[[x, y], ...]</code> \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA), \u0D91\u0DC4\u0DD2 \u0DAF\u0DD2\u0D9C \u0DC3\u0DC4 \u0D9C\u0DAD\u0DC0\u0DB1 \u0D9A\u0DCF\u0DBD\u0DBA.</span></td></tr>
<tr><td><code>operator</code></td><td>-</td><td><code>{code, name, role, shift}</code> <span>forklift \u0D91\u0D9A\u0D9A \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DCF (\u0DB1\u0DB8 \u0DBA\u0DA7\u0DD2\u0DB1\u0DCA \u0D87\u0DB3\u0DDA).</span></td></tr>
<tr><td><code>alert</code>, <code>alertMsg</code></td><td>-</td><td><span><code>true</code> \u0DB1\u0DB8\u0DCA \u0DBB\u0DAD\u0DD4 alert badge \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DCF Alerts pill \u0D91\u0D9A\u0DDA \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0D9C\u0DAD \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr></table></div>

<h3><span>Entities \u0DBA\u0DD0\u0DC0\u0DD3\u0DB8: <code>POST /api/live</code></span></h3>
<pre data-lang="http"><code>POST /api/live
{
  "warehouse": "W1",
  "vehicles": [
    { "id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "status": "to-pick",
      "code": "FL-77", "name": "Forklift 77", "label": 12,
      "task": { "sku": "ITM-004", "item": "Tea", "qty": 12, "location": "W1-R03-BY012", "step": "Going to pick" } },
    { "id": "AGV-9", "type": "agv", "x": 10, "y": 9.5, "battery": 72, "state": "In fleet",
      "mode": "Automatic", "model": "MG-T12", "alert": true, "alertMsg": "Low battery" }
  ],
  "workers": [ { "id": "E-5", "x": 12, "y": 9.5, "code": "EMP-5", "name": "A. Perera", "status": "to-pick" } ],
  "remove": [ "OLD-1" ]
}</code></pre>

<ul><li>\u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DD6 \u0DAF\u0DDA \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0D95\u0DB1\u0DD1 \u0DAD\u0DBB\u0DB8\u0DCA \u0DC0\u0DCF\u0DBB\u0DBA\u0D9A\u0DCA \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1 (\u0DAD\u0DAD\u0DCA\u0DB4\u0DBB 1-5\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DC0\u0DAD\u0DCA). \u0DC4\u0DD0\u0DB8 \u0D87\u0DB8\u0DAD\u0DD4\u0DB8\u0D9A\u0DCA\u0DB8 \u0D91\u0D9A\u0DB8 <code>id</code> \u0D87\u0DAD\u0DD2 \u0DB4\u0DDA\u0DC5\u0DD2 \u0DBA\u0DCF\u0DC0\u0DAD\u0DCA\u0D9A\u0DCF\u0DBD\u0DD3\u0DB1 \u0D9A\u0DBB \u0D85\u0DBD\u0DD4\u0DAD\u0DCA \u0D92\u0DC0\u0DCF \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2.</li><li>\u0DBA\u0DC0\u0DB1 \u0DB4\u0DDA\u0DC5\u0DD2 <b>simulate \u0DB1\u0DDC\u0D9A\u0DD9\u0DBB\u0DDA</b>: \u0D94\u0DB6 \u0D85\u0DBD\u0DD4\u0DAD\u0DCA \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1\u0DBA\u0D9A\u0DCA \u0DBA\u0DC0\u0DB1 \u0DAD\u0DD9\u0D9A\u0DCA, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA id \u0D91\u0D9A <code>remove</code> \u0DC4\u0DD2 \u0DAF\u0D9A\u0DCA\u0DC0\u0DB1 \u0DAD\u0DD9\u0D9A\u0DCA \u0D92\u0DC0\u0DCF \u0D94\u0DB6 \u0DAF\u0DD0\u0DB8\u0DD6 \u0DAD\u0DD0\u0DB1\u0DB8 \u0DAD\u0DD2\u0DB6\u0DDA. \u0DC3\u0DCA\u0DC0\u0DBA\u0D82\u0D9A\u0DCA\u200D\u0DBB\u0DD3\u0DBA time-out \u0DB1\u0DD0\u0DAD; \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF vehicle \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DD2\u0DA7\u0DC0 \u0D9C\u0DD2\u0DBA \u0DC0\u0DD2\u0DA7 <code>remove</code> \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1.</li><li>\u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB <code>{"ok": true, "stats": {...}}</code>. \u0DB1\u0DDC\u0DAF\u0DB1\u0DCA\u0DB1\u0DCF \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DA7 HTTP 404.</li></ul>
<h3><span>\u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2 \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DAF\u0DDA</span></h3>
<pre data-lang="http"><code>POST /api/picks            // create an order (the server finds the bins)
{ "warehouse": "W1", "sku": "ITM-004", "qty": 15 }

POST /api/movements        // stock change in one bin
{ "code": "W1-R01-BY001-S1-BN1", "type": "return", "qty": 3 }   // return | adjust | sale | receive

POST /api/gates/events     // gate counters, queue, open / closed (with a reason)
{ "gate": "W1-OUT-2", "trucks": 1, "pallets": 12, "queue": 2, "status": "closed", "reason": "Dock leveller under repair" }

POST /api/fleet            // how many employees, forklifts, robots, carts
{ "warehouse": "W1", "employees": 45, "forklifts": 20, "robots": 6, "carts": 16 }</code></pre>

<p>\u0DAF\u0DDD\u0DC2 \u0DC3\u0DBB\u0DBD JSON \u0DC0\u0DDA, \u0D8B\u0DAF\u0DCF: <code>409 {"error":"not enough stock"}</code> \u0DC4\u0DDD <code>400 {"error":"type (return|adjust|sale|receive) and non-zero qty required"}</code>. \u0DAD\u0DDC\u0D9C \u0DA0\u0DBD\u0DB1\u0DBA\u0D9A\u0DCA <code>fillVer</code> \u0DC0\u0DD0\u0DA9\u0DD2 \u0D9A\u0DBB\u0DBA\u0DD2; \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF \u0DC3\u0DD1\u0DB8 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0D9A\u0DCA\u0DB8 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD \u0D92 bay \u0D91\u0D9A \u0DB1\u0DD0\u0DC0\u0DAD \u0DB4\u0DCF\u0DA7 \u0D9A\u0DBB\u0DBA\u0DD2.</p>
<h3><span>\u0D94\u0DB6\u0DDA\u0DB8 \u0D9A\u0DDA\u0DAD\u0DBA\u0DD9\u0DB1\u0DCA \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DD0\u0DC0\u0DD3\u0DB8</span></h3>
<pre data-lang="js" data-file="push-live.js"><code>// Node 18+ (fetch is built in): push the position of every vehicle once a second
const BASE = 'http://127.0.0.1:5173';

async function pushPositions() {
  const rows = await readFromYourSystem();          // [{ id, x, y, type, ... }] in metres
  await fetch(BASE + '/api/live', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ warehouse: 'W1', vehicles: rows })
  });
}
setInterval(() =&gt; pushPositions().catch(console.error), 1000);</code></pre>
<pre data-lang="term"><code># PowerShell
> Invoke-RestMethod -Method Post -Uri http://127.0.0.1:5173/api/live -ContentType "application/json" -Body '{"warehouse":"W1","vehicles":[{"id":"FL-77","type":"forklift","x":40,"y":18}]}'
ok stats
-- -----
True @{employees=50; drivers=0; workers=50; vehicles=31; alerts=3; ...}

# curl
> curl -X POST http://127.0.0.1:5173/api/live -H "Content-Type: application/json" -d "{\\"warehouse\\":\\"W1\\",\\"vehicles\\":[{\\"id\\":\\"FL-77\\",\\"type\\":\\"forklift\\",\\"x\\":40,\\"y\\":18}]}"</code></pre>
<h3><span>\u0D94\u0DB6\u0DDA \u0DAF\u0DAD\u0DCA\u0DAD \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA</span></h3>

<p>Server \u0D91\u0D9A <b>external \u0DB8\u0DCF\u0DAF\u0DD2\u0DBD\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA</b> \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DCA\u0DB1: <code>MODE=external npm start</code>. \u0DAD\u0DC0\u0DAF\u0DD4\u0DBB\u0DA7\u0DAD\u0DCA \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA \u0DB1\u0DDC\u0DC0\u0DDA (\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA, vehicles, \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA, \u0DAD\u0DDC\u0D9C \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA\u0D9A\u0DB8\u0DCA, gate traffic \u0DB1\u0DD0\u0DAD), \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1\u0DCA\u0DB1\u0DDA \u0D94\u0DB6 \u0DBA\u0DC0\u0DB1 \u0DAF\u0DDA \u0DC4\u0DBB\u0DD2\u0DBA\u0DA7\u0DB8\u0DBA\u0DD2. \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DC3\u0DD0\u0D9A\u0DC3\u0DD4\u0DB8\u0DCA, API key \u0DC3\u0DC4 \u0DC3\u0DD4\u0DBB\u0DD0\u0D9A\u0DD2 \u0DAF\u0DAD\u0DCA\u0DAD <a href="#/operate/server">Server settings</a> \u0D9A\u0DDC\u0DA7\u0DC3\u0DDA \u0D87\u0DAD.</p>
`}},outputs:{id:"outputs",cat:"data",title:{en:"Real outputs (what the package returns)",si:"\u0DC3\u0DD0\u0DB6\u0DD1 outputs (package \u0D91\u0D9A \u0D86\u0DB4\u0DC3\u0DD4 \u0DAF\u0DD9\u0DB1 \u0DAF\u0DDA)"},html:{en:`

<p>These are real answers from the running package server (some values are trimmed). Use them to see exactly what the map receives and what your code gets back.</p>
<h3>GET /api/live?warehouse=W1 <span class="opt">snapshot</span></h3><pre data-lang="json" data-file="GET /api/live"><code>{
  "ts": 1797661388821,
  "warehouse": "W1",
  "fillVer": 9,
  "traffic": {
    "country": "LK",
    "leftHand": 1
  },
  "vehicles": [
    {
      "id": "F04",
      "x": 11.5,
      "y": 16.8,
      "code": "FL-04",
      "name": "Forklift 04",
      "number": 4,
      "model": "Crown C-5",
      "label": "6",
      "task": {
        "id": "PK-0019",
        "sku": "ITM-022",
        "item": "Packaging boxes",
        "qty": 6,
        "location": "W1-R02-BY038",
        "status": "assigned",
        "carrying": false,
        "step": "Carrying to the gate"
      },
      "note": null,
      "cart": null,
      "cartCode": null,
      "type": "forklift",
      "status": "parked",
      "alert": false,
      "operator": null
    },
    {
      "id": "AGV-01",
      "x": 65.4,
      "y": 50.87,
      "code": "RB-01",
      "name": "Robot 01",
      "number": 1,
      "label": "2",
      "task": {
        "id": "PK-0016",
        "sku": "ITM-023",
        "item": "Bottled water",
        "qty": 2,
        "location": "W1-R08-BY022",
        "status": "assigned",
        "carrying": false,
        "step": "Going to pick"
      },
      "note": null,
      "cart": null,
      "cartCode": null,
      "type": "agv",
      "status": "to-pick",
      "battery": 88,
      "fleetState": "In fleet",
      "mode": "Automatic",
      "model": "Robodog MG-T12",
      "alert": false
    }
  ],
  "// ... more vehicles": "(30 in total)",
  "workers": [
    {
      "id": "W01",
      "x": 65.4,
      "y": 61,
      "code": "EMP-001",
      "name": "Kasun Perera",
      "number": 1,
      "role": "Picker",
      "shift": "A (06:00-14:00)",
      "label": "2",
      "task": {
        "id": "PK-0001",
        "sku": "ITM-033",
        "item": "Batteries",
        "qty": 2,
        "location": "W1-R25-BY025",
        "status": "delivering",
        "carrying": true,
        "step": "Taking it to packing"
      },
      "note": null,
      "cart": "W1-CS5-K1",
      "cartCode": "CT-17",
      "type": "worker",
      "status": "delivering",
      "alert": false
    }
  ],
  "carts": [
    {
      "id": "W1-CS1-K1",
      "code": "CT-01",
      "number": 1,
      "name": "Cart 01",
      "stand": "W1-CS1",
      "userName": "Nimal Jayasinghe",
      "userCode": "EMP-002",
      "hx": -1,
      "hy": 0,
      "x": 80.03,
      "y": 20.6,
      "status": "in-use",
      "user": "W02",
      "task": {
        "id": "PK-0004",
        "sku": "ITM-036",
        "item": "Pens",
        "qty": 2,
        "location": "W1-R14-BY023",
        "status": "delivering",
        "carrying": true,
        "step": "Taking it to packing"
      }
    }
  ],
  "gates": [
    {
      "id": "W1-OUT-4",
      "label": "OUT 4",
      "type": "outbound",
      "trucks": 5,
      "pallets": 58,
      "queue": 2,
      "status": "closed",
      "reason": "Dock leveller under repair",
      "lastTs": 1797661228657
    }
  ],
  "picks": [
    {
      "id": "PK-0023",
      "warehouse": "W1",
      "sku": "ITM-015",
      "item": "Cooking oil drums",
      "qty": 10,
      "code": "W1-R10-BY006-S3-BN2",
      "rack": "R10",
      "bay": "W1-R10-BY006",
      "status": "assigned",
      "vehicleId": "F11",
      "createdAt": 1797661375919,
      "doneAt": null,
      "access": [
        93,
        32
      ],
      "dir": [
        -1,
        0
      ],
      "gate": null,
      "bayC": [
        93,
        28.1
      ],
      "rackType": "bulk",
      "reach": 2.4,
      "picker": {
        "code": "FL-11",
        "name": "Forklift 11"
      }
    }
  ],
  "alerts": [
    {
      "id": "AL-W1-1",
      "vehicleId": "F01",
      "msg": "Low battery",
      "x": 16.7,
      "y": 16.8
    }
  ],
  "stats": {
    "employees": 50,
    "drivers": 0,
    "workers": 50,
    "vehicles": 30,
    "alerts": 3,
    "picksOpen": 14,
    "picksDone": 0,
    "parked": 29,
    "trafficWaiting": 0,
    "trafficForced": 0
  }
}</code></pre>
<h3>GET /api/fill?warehouse=W1 <span class="opt">bay colours</span></h3><pre data-lang="json" data-file="GET /api/fill"><code>// one bay of 678
{
  "version": 9,
  "bays": {
    "W1-R01-BY001": {
      "q": 101,
      "cap": 800,
      "used": 5,
      "sold": 1031,
      "ret": 72,
      "adj": 4,
      "bins": [
        [
          13,
          100,
          230,
          21,
          0,
          1
        ],
        [
          0,
          100,
          0,
          0,
          0,
          0
        ],
        [
          0,
          100,
          0,
          0,
          0,
          0
        ],
        [
          31,
          100,
          108,
          1,
          0,
          1
        ],
        [
          10,
          100,
          39,
          3,
          0,
          1
        ],
        [
          25,
          100,
          269,
          8,
          0,
          1
        ],
        [
          22,
          100,
          385,
          39,
          0,
          1
        ],
        [
          0,
          100,
          0,
          0,
          0,
          0
        ]
      ],
      "items": [
        [
          "ITM-017",
          63
        ],
        [
          "ITM-027",
          25
        ],
        [
          "ITM-021",
          13
        ]
      ]
    }
  }
}</code></pre>
<h3>GET /api/bay/W1-R01-BY001 <span class="opt">bins</span></h3><pre data-lang="json" data-file="GET /api/bay"><code>{
  "bay": "W1-R01-BY001",
  "rows": [
    {
      "code": "W1-R01-BY001-S4-BN1",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 4,
      "bin": 1,
      "sku": "ITM-017",
      "item": "Tea cartons",
      "qty": 22,
      "capacity": 100,
      "level": "low",
      "sold": 385,
      "returned": 39,
      "adjusted": 5
    },
    {
      "code": "W1-R01-BY001-S4-BN2",
      "shelf": 4,
      "bin": 2,
      "sku": null,
      "item": null,
      "qty": 0,
      "capacity": 100,
      "level": "empty",
      "sold": 0,
      "returned": 0,
      "adjusted": 0
    },
    {
      "code": "W1-R01-BY001-S3-BN1",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 3,
      "bin": 1,
      "sku": "ITM-017",
      "item": "Tea cartons",
      "qty": 10,
      "capacity": 100,
      "level": "low",
      "sold": 39,
      "returned": 3,
      "adjusted": 1
    },
    {
      "code": "W1-R01-BY001-S3-BN2",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 3,
      "bin": 2,
      "sku": "ITM-027",
      "item": "Detergent",
      "qty": 25,
      "capacity": 100,
      "level": "low",
      "sold": 269,
      "returned": 8,
      "adjusted": 0
    },
    {
      "code": "W1-R01-BY001-S2-BN1",
      "shelf": 2,
      "bin": 1,
      "sku": null,
      "item": null,
      "qty": 0,
      "capacity": 100,
      "level": "empty",
      "sold": 0,
      "returned": 0,
      "adjusted": 0
    },
    {
      "code": "W1-R01-BY001-S2-BN2",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 2,
      "bin": 2,
      "sku": "ITM-017",
      "item": "Tea cartons",
      "qty": 31,
      "capacity": 100,
      "level": "low",
      "sold": 108,
      "returned": 1,
      "adjusted": 3
    },
    {
      "code": "W1-R01-BY001-S1-BN1",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 1,
      "bin": 1,
      "sku": "ITM-021",
      "item": "Paper reams",
      "qty": 14,
      "capacity": 100,
      "level": "low",
      "sold": 230,
      "returned": 21,
      "adjusted": -5
    },
    {
      "code": "W1-R01-BY001-S1-BN2",
      "shelf": 1,
      "bin": 2,
      "sku": null,
      "item": null,
      "qty": 0,
      "capacity": 100,
      "level": "empty",
      "sold": 0,
      "returned": 0,
      "adjusted": 0
    }
  ]
}</code></pre>
<h3>GET /api/gates?warehouse=W1</h3><pre data-lang="json" data-file="GET /api/gates"><code>{
  "warehouse": "W1",
  "gates": [
    {
      "id": "W1-IN-1",
      "label": "IN 1",
      "type": "inbound",
      "trucks": 8,
      "pallets": 40,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661370702
    },
    {
      "id": "W1-IN-2",
      "label": "IN 2",
      "type": "inbound",
      "trucks": 4,
      "pallets": 50,
      "queue": 2,
      "status": "open",
      "reason": null,
      "lastTs": 1797661381636
    },
    {
      "id": "W1-IN-3",
      "label": "IN 3",
      "type": "inbound",
      "trucks": 3,
      "pallets": 64,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661377993
    },
    {
      "id": "W1-IN-4",
      "label": "IN 4",
      "type": "inbound",
      "trucks": 10,
      "pallets": 27,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661388881
    },
    {
      "id": "W1-IN-5",
      "label": "IN 5",
      "type": "inbound",
      "trucks": 9,
      "pallets": 17,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661288657
    },
    {
      "id": "W1-OUT-1",
      "label": "OUT 1",
      "type": "outbound",
      "trucks": 7,
      "pallets": 70,
      "queue": 2,
      "status": "open",
      "reason": null,
      "lastTs": 1797661374350
    },
    {
      "id": "W1-OUT-2",
      "label": "OUT 2",
      "type": "outbound",
      "trucks": 3,
      "pallets": 77,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661385243
    },
    {
      "id": "W1-OUT-3",
      "label": "OUT 3",
      "type": "outbound",
      "trucks": 5,
      "pallets": 63,
      "queue": 2,
      "status": "open",
      "reason": null,
      "lastTs": 1797660268657
    },
    {
      "id": "W1-OUT-4",
      "label": "OUT 4",
      "type": "outbound",
      "trucks": 5,
      "pallets": 58,
      "queue": 2,
      "status": "closed",
      "reason": "Dock leveller under repair",
      "lastTs": 1797661228657
    },
    {
      "id": "W1-OUT-5",
      "label": "OUT 5",
      "type": "outbound",
      "trucks": 4,
      "pallets": 51,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661367068
    }
  ],
  "totals": {
    "inbound": {
      "gates": 5,
      "trucks": 34,
      "pallets": 198,
      "queue": 2
    },
    "outbound": {
      "gates": 5,
      "trucks": 24,
      "pallets": 319,
      "queue": 6
    }
  }
}</code></pre>
<h3>GET /api/restrooms?warehouse=W1</h3><pre data-lang="json" data-file="GET /api/restrooms"><code>[
  {
    "warehouse": "W1",
    "warehouseName": "Production hall 2",
    "id": "W1-RR1",
    "name": "Rest room",
    "location": "east part of the warehouse",
    "position": {
      "x": 94.2,
      "y": 47
    },
    "sizeM": {
      "w": 12,
      "h": 8
    },
    "areaM2": 96,
    "center": {
      "x": 100.2,
      "y": 51
    },
    "bounds": {
      "x1": 94.2,
      "y1": 47,
      "x2": 106.2,
      "y2": 55
    },
    "door": {
      "x": 100.2,
      "y": 55
    },
    "doorSide": "south",
    "road": "W1-K90",
    "seatSpots": 28,
    "capacityEmployees": 112,
    "packingStations": [
      {
        "id": "W1-PS1",
        "gate": "W1-OUT-1",
        "x": 102.4,
        "y": 14,
        "w": 5.2,
        "h": 3
      },
      {
        "id": "W1-PS2",
        "gate": "W1-OUT-2",
        "x": 70.4,
        "y": 14,
        "w": 5.2,
        "h": 3
      }
    ],
    "note": "x, y are metres from the top-left corner of the warehouse"
  }
]</code></pre>
<h3>GET /api/fleet?warehouse=W1</h3><pre data-lang="json" data-file="GET /api/fleet"><code>{
  "warehouse": "W1",
  "counts": {
    "employees": 50,
    "drivers": 0,
    "walkers": 50,
    "forklifts_without_driver": 0,
    "forklifts": 24,
    "robots": 6,
    "carts": 24
  },
  "capacity": {
    "employees": 500,
    "forklifts": 24,
    "robots": 6,
    "carts": 24
  }
}</code></pre>
<h3>GET /api/traffic</h3><pre data-lang="json" data-file="GET /api/traffic"><code>{
  "warehouses": [
    {
      "warehouse": "W1",
      "country": "LK",
      "countryName": "Sri Lanka",
      "leftHand": 1
    },
    {
      "warehouse": "W2",
      "country": "LK",
      "countryName": "Sri Lanka",
      "leftHand": 1
    },
    {
      "warehouse": "W3",
      "country": "GB",
      "countryName": "United Kingdom",
      "leftHand": 1
    }
  ],
  "countries": {
    "LK": {
      "name": "Sri Lanka",
      "leftHand": 1
    },
    "GB": {
      "name": "United Kingdom",
      "leftHand": 1
    },
    "...": "more countries"
  }
}</code></pre>
<h3>POST /api/live / /api/picks / /api/movements / /api/gates/events <span class="opt">replies</span></h3><pre data-lang="json" data-file="replies"><code>{
  "POST /api/live": {
    "ok": true,
    "stats": {
      "employees": 14,
      "drivers": 0,
      "workers": 14,
      "vehicles": 7,
      "alerts": 1,
      "picksOpen": 4,
      "picksDone": 0,
      "parked": 6,
      "trafficWaiting": 0,
      "trafficForced": 0
    }
  },
  "POST /api/picks": {
    "status": 409,
    "body": {
      "tasks": [],
      "shortfall": 5
    }
  },
  "POST /api/movements": {
    "status": 200,
    "body": {
      "code": "W1-R01-BY001-S1-BN1",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 1,
      "bin": 1,
      "sku": "ITM-021",
      "item": "Paper reams",
      "qty": 14,
      "capacity": 100,
      "level": "low",
      "sold": 230,
      "returned": 21,
      "adjusted": -5
    }
  },
  "POST /api/gates/events": {
    "status": 200,
    "body": {
      "id": "W1-IN-1",
      "label": "IN 1",
      "type": "inbound",
      "trucks": 9,
      "pallets": 52,
      "queue": 2,
      "status": "open",
      "reason": null,
      "lastTs": 1797661388909
    }
  }
}</code></pre>
`,si:`

<p>\u0DB8\u0DDA\u0DC0\u0DCF \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DB1 package server \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DBD\u0DD0\u0DB6\u0DD4\u0DAB\u0DD4 \u0DC3\u0DD0\u0DB6\u0DD1 \u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB\u0DD4 (\u0DC3\u0DB8\u0DC4\u0DBB \u0D85\u0D9C\u0DBA\u0DB1\u0DCA \u0D9A\u0DD9\u0DA7\u0DD2 \u0D9A\u0DBB \u0D87\u0DAD). \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DA7 \u0DBD\u0DD0\u0DB6\u0DD9\u0DB1 \u0DAF\u0DDA \u0DC3\u0DC4 \u0D94\u0DB6\u0DDA \u0D9A\u0DDA\u0DAD\u0DBA\u0DA7 \u0D86\u0DB4\u0DC3\u0DD4 \u0DBD\u0DD0\u0DB6\u0DD9\u0DB1 \u0DAF\u0DDA \u0DC4\u0DBB\u0DD2\u0DBA\u0DA7\u0DB8 \u0DAF\u0DD0\u0DB1\u0D9C\u0DD0\u0DB1\u0DD3\u0DB8\u0DA7 \u0DB8\u0DDA\u0DC0\u0DCF \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</p>
<h3>GET /api/live?warehouse=W1 <span class="opt">snapshot</span></h3><pre data-lang="json" data-file="GET /api/live"><code>{
  "ts": 1797661388821,
  "warehouse": "W1",
  "fillVer": 9,
  "traffic": {
    "country": "LK",
    "leftHand": 1
  },
  "vehicles": [
    {
      "id": "F04",
      "x": 11.5,
      "y": 16.8,
      "code": "FL-04",
      "name": "Forklift 04",
      "number": 4,
      "model": "Crown C-5",
      "label": "6",
      "task": {
        "id": "PK-0019",
        "sku": "ITM-022",
        "item": "Packaging boxes",
        "qty": 6,
        "location": "W1-R02-BY038",
        "status": "assigned",
        "carrying": false,
        "step": "Carrying to the gate"
      },
      "note": null,
      "cart": null,
      "cartCode": null,
      "type": "forklift",
      "status": "parked",
      "alert": false,
      "operator": null
    },
    {
      "id": "AGV-01",
      "x": 65.4,
      "y": 50.87,
      "code": "RB-01",
      "name": "Robot 01",
      "number": 1,
      "label": "2",
      "task": {
        "id": "PK-0016",
        "sku": "ITM-023",
        "item": "Bottled water",
        "qty": 2,
        "location": "W1-R08-BY022",
        "status": "assigned",
        "carrying": false,
        "step": "Going to pick"
      },
      "note": null,
      "cart": null,
      "cartCode": null,
      "type": "agv",
      "status": "to-pick",
      "battery": 88,
      "fleetState": "In fleet",
      "mode": "Automatic",
      "model": "Robodog MG-T12",
      "alert": false
    }
  ],
  "// ... more vehicles": "(30 in total)",
  "workers": [
    {
      "id": "W01",
      "x": 65.4,
      "y": 61,
      "code": "EMP-001",
      "name": "Kasun Perera",
      "number": 1,
      "role": "Picker",
      "shift": "A (06:00-14:00)",
      "label": "2",
      "task": {
        "id": "PK-0001",
        "sku": "ITM-033",
        "item": "Batteries",
        "qty": 2,
        "location": "W1-R25-BY025",
        "status": "delivering",
        "carrying": true,
        "step": "Taking it to packing"
      },
      "note": null,
      "cart": "W1-CS5-K1",
      "cartCode": "CT-17",
      "type": "worker",
      "status": "delivering",
      "alert": false
    }
  ],
  "carts": [
    {
      "id": "W1-CS1-K1",
      "code": "CT-01",
      "number": 1,
      "name": "Cart 01",
      "stand": "W1-CS1",
      "userName": "Nimal Jayasinghe",
      "userCode": "EMP-002",
      "hx": -1,
      "hy": 0,
      "x": 80.03,
      "y": 20.6,
      "status": "in-use",
      "user": "W02",
      "task": {
        "id": "PK-0004",
        "sku": "ITM-036",
        "item": "Pens",
        "qty": 2,
        "location": "W1-R14-BY023",
        "status": "delivering",
        "carrying": true,
        "step": "Taking it to packing"
      }
    }
  ],
  "gates": [
    {
      "id": "W1-OUT-4",
      "label": "OUT 4",
      "type": "outbound",
      "trucks": 5,
      "pallets": 58,
      "queue": 2,
      "status": "closed",
      "reason": "Dock leveller under repair",
      "lastTs": 1797661228657
    }
  ],
  "picks": [
    {
      "id": "PK-0023",
      "warehouse": "W1",
      "sku": "ITM-015",
      "item": "Cooking oil drums",
      "qty": 10,
      "code": "W1-R10-BY006-S3-BN2",
      "rack": "R10",
      "bay": "W1-R10-BY006",
      "status": "assigned",
      "vehicleId": "F11",
      "createdAt": 1797661375919,
      "doneAt": null,
      "access": [
        93,
        32
      ],
      "dir": [
        -1,
        0
      ],
      "gate": null,
      "bayC": [
        93,
        28.1
      ],
      "rackType": "bulk",
      "reach": 2.4,
      "picker": {
        "code": "FL-11",
        "name": "Forklift 11"
      }
    }
  ],
  "alerts": [
    {
      "id": "AL-W1-1",
      "vehicleId": "F01",
      "msg": "Low battery",
      "x": 16.7,
      "y": 16.8
    }
  ],
  "stats": {
    "employees": 50,
    "drivers": 0,
    "workers": 50,
    "vehicles": 30,
    "alerts": 3,
    "picksOpen": 14,
    "picksDone": 0,
    "parked": 29,
    "trafficWaiting": 0,
    "trafficForced": 0
  }
}</code></pre>
<h3>GET /api/fill?warehouse=W1 <span class="opt">bay colours</span></h3><pre data-lang="json" data-file="GET /api/fill"><code>// one bay of 678
{
  "version": 9,
  "bays": {
    "W1-R01-BY001": {
      "q": 101,
      "cap": 800,
      "used": 5,
      "sold": 1031,
      "ret": 72,
      "adj": 4,
      "bins": [
        [
          13,
          100,
          230,
          21,
          0,
          1
        ],
        [
          0,
          100,
          0,
          0,
          0,
          0
        ],
        [
          0,
          100,
          0,
          0,
          0,
          0
        ],
        [
          31,
          100,
          108,
          1,
          0,
          1
        ],
        [
          10,
          100,
          39,
          3,
          0,
          1
        ],
        [
          25,
          100,
          269,
          8,
          0,
          1
        ],
        [
          22,
          100,
          385,
          39,
          0,
          1
        ],
        [
          0,
          100,
          0,
          0,
          0,
          0
        ]
      ],
      "items": [
        [
          "ITM-017",
          63
        ],
        [
          "ITM-027",
          25
        ],
        [
          "ITM-021",
          13
        ]
      ]
    }
  }
}</code></pre>
<h3>GET /api/bay/W1-R01-BY001 <span class="opt">bins</span></h3><pre data-lang="json" data-file="GET /api/bay"><code>{
  "bay": "W1-R01-BY001",
  "rows": [
    {
      "code": "W1-R01-BY001-S4-BN1",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 4,
      "bin": 1,
      "sku": "ITM-017",
      "item": "Tea cartons",
      "qty": 22,
      "capacity": 100,
      "level": "low",
      "sold": 385,
      "returned": 39,
      "adjusted": 5
    },
    {
      "code": "W1-R01-BY001-S4-BN2",
      "shelf": 4,
      "bin": 2,
      "sku": null,
      "item": null,
      "qty": 0,
      "capacity": 100,
      "level": "empty",
      "sold": 0,
      "returned": 0,
      "adjusted": 0
    },
    {
      "code": "W1-R01-BY001-S3-BN1",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 3,
      "bin": 1,
      "sku": "ITM-017",
      "item": "Tea cartons",
      "qty": 10,
      "capacity": 100,
      "level": "low",
      "sold": 39,
      "returned": 3,
      "adjusted": 1
    },
    {
      "code": "W1-R01-BY001-S3-BN2",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 3,
      "bin": 2,
      "sku": "ITM-027",
      "item": "Detergent",
      "qty": 25,
      "capacity": 100,
      "level": "low",
      "sold": 269,
      "returned": 8,
      "adjusted": 0
    },
    {
      "code": "W1-R01-BY001-S2-BN1",
      "shelf": 2,
      "bin": 1,
      "sku": null,
      "item": null,
      "qty": 0,
      "capacity": 100,
      "level": "empty",
      "sold": 0,
      "returned": 0,
      "adjusted": 0
    },
    {
      "code": "W1-R01-BY001-S2-BN2",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 2,
      "bin": 2,
      "sku": "ITM-017",
      "item": "Tea cartons",
      "qty": 31,
      "capacity": 100,
      "level": "low",
      "sold": 108,
      "returned": 1,
      "adjusted": 3
    },
    {
      "code": "W1-R01-BY001-S1-BN1",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 1,
      "bin": 1,
      "sku": "ITM-021",
      "item": "Paper reams",
      "qty": 14,
      "capacity": 100,
      "level": "low",
      "sold": 230,
      "returned": 21,
      "adjusted": -5
    },
    {
      "code": "W1-R01-BY001-S1-BN2",
      "shelf": 1,
      "bin": 2,
      "sku": null,
      "item": null,
      "qty": 0,
      "capacity": 100,
      "level": "empty",
      "sold": 0,
      "returned": 0,
      "adjusted": 0
    }
  ]
}</code></pre>
<h3>GET /api/gates?warehouse=W1</h3><pre data-lang="json" data-file="GET /api/gates"><code>{
  "warehouse": "W1",
  "gates": [
    {
      "id": "W1-IN-1",
      "label": "IN 1",
      "type": "inbound",
      "trucks": 8,
      "pallets": 40,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661370702
    },
    {
      "id": "W1-IN-2",
      "label": "IN 2",
      "type": "inbound",
      "trucks": 4,
      "pallets": 50,
      "queue": 2,
      "status": "open",
      "reason": null,
      "lastTs": 1797661381636
    },
    {
      "id": "W1-IN-3",
      "label": "IN 3",
      "type": "inbound",
      "trucks": 3,
      "pallets": 64,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661377993
    },
    {
      "id": "W1-IN-4",
      "label": "IN 4",
      "type": "inbound",
      "trucks": 10,
      "pallets": 27,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661388881
    },
    {
      "id": "W1-IN-5",
      "label": "IN 5",
      "type": "inbound",
      "trucks": 9,
      "pallets": 17,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661288657
    },
    {
      "id": "W1-OUT-1",
      "label": "OUT 1",
      "type": "outbound",
      "trucks": 7,
      "pallets": 70,
      "queue": 2,
      "status": "open",
      "reason": null,
      "lastTs": 1797661374350
    },
    {
      "id": "W1-OUT-2",
      "label": "OUT 2",
      "type": "outbound",
      "trucks": 3,
      "pallets": 77,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661385243
    },
    {
      "id": "W1-OUT-3",
      "label": "OUT 3",
      "type": "outbound",
      "trucks": 5,
      "pallets": 63,
      "queue": 2,
      "status": "open",
      "reason": null,
      "lastTs": 1797660268657
    },
    {
      "id": "W1-OUT-4",
      "label": "OUT 4",
      "type": "outbound",
      "trucks": 5,
      "pallets": 58,
      "queue": 2,
      "status": "closed",
      "reason": "Dock leveller under repair",
      "lastTs": 1797661228657
    },
    {
      "id": "W1-OUT-5",
      "label": "OUT 5",
      "type": "outbound",
      "trucks": 4,
      "pallets": 51,
      "queue": 0,
      "status": "open",
      "reason": null,
      "lastTs": 1797661367068
    }
  ],
  "totals": {
    "inbound": {
      "gates": 5,
      "trucks": 34,
      "pallets": 198,
      "queue": 2
    },
    "outbound": {
      "gates": 5,
      "trucks": 24,
      "pallets": 319,
      "queue": 6
    }
  }
}</code></pre>
<h3>GET /api/restrooms?warehouse=W1</h3><pre data-lang="json" data-file="GET /api/restrooms"><code>[
  {
    "warehouse": "W1",
    "warehouseName": "Production hall 2",
    "id": "W1-RR1",
    "name": "Rest room",
    "location": "east part of the warehouse",
    "position": {
      "x": 94.2,
      "y": 47
    },
    "sizeM": {
      "w": 12,
      "h": 8
    },
    "areaM2": 96,
    "center": {
      "x": 100.2,
      "y": 51
    },
    "bounds": {
      "x1": 94.2,
      "y1": 47,
      "x2": 106.2,
      "y2": 55
    },
    "door": {
      "x": 100.2,
      "y": 55
    },
    "doorSide": "south",
    "road": "W1-K90",
    "seatSpots": 28,
    "capacityEmployees": 112,
    "packingStations": [
      {
        "id": "W1-PS1",
        "gate": "W1-OUT-1",
        "x": 102.4,
        "y": 14,
        "w": 5.2,
        "h": 3
      },
      {
        "id": "W1-PS2",
        "gate": "W1-OUT-2",
        "x": 70.4,
        "y": 14,
        "w": 5.2,
        "h": 3
      }
    ],
    "note": "x, y are metres from the top-left corner of the warehouse"
  }
]</code></pre>
<h3>GET /api/fleet?warehouse=W1</h3><pre data-lang="json" data-file="GET /api/fleet"><code>{
  "warehouse": "W1",
  "counts": {
    "employees": 50,
    "drivers": 0,
    "walkers": 50,
    "forklifts_without_driver": 0,
    "forklifts": 24,
    "robots": 6,
    "carts": 24
  },
  "capacity": {
    "employees": 500,
    "forklifts": 24,
    "robots": 6,
    "carts": 24
  }
}</code></pre>
<h3>GET /api/traffic</h3><pre data-lang="json" data-file="GET /api/traffic"><code>{
  "warehouses": [
    {
      "warehouse": "W1",
      "country": "LK",
      "countryName": "Sri Lanka",
      "leftHand": 1
    },
    {
      "warehouse": "W2",
      "country": "LK",
      "countryName": "Sri Lanka",
      "leftHand": 1
    },
    {
      "warehouse": "W3",
      "country": "GB",
      "countryName": "United Kingdom",
      "leftHand": 1
    }
  ],
  "countries": {
    "LK": {
      "name": "Sri Lanka",
      "leftHand": 1
    },
    "GB": {
      "name": "United Kingdom",
      "leftHand": 1
    },
    "...": "more countries"
  }
}</code></pre>
<h3>POST /api/live / /api/picks / /api/movements / /api/gates/events <span class="opt">replies</span></h3><pre data-lang="json" data-file="replies"><code>{
  "POST /api/live": {
    "ok": true,
    "stats": {
      "employees": 14,
      "drivers": 0,
      "workers": 14,
      "vehicles": 7,
      "alerts": 1,
      "picksOpen": 4,
      "picksDone": 0,
      "parked": 6,
      "trafficWaiting": 0,
      "trafficForced": 0
    }
  },
  "POST /api/picks": {
    "status": 409,
    "body": {
      "tasks": [],
      "shortfall": 5
    }
  },
  "POST /api/movements": {
    "status": 200,
    "body": {
      "code": "W1-R01-BY001-S1-BN1",
      "warehouse": "W1",
      "rack": "R01",
      "bay": 1,
      "shelf": 1,
      "bin": 1,
      "sku": "ITM-021",
      "item": "Paper reams",
      "qty": 14,
      "capacity": 100,
      "level": "low",
      "sold": 230,
      "returned": 21,
      "adjusted": -5
    }
  },
  "POST /api/gates/events": {
    "status": 200,
    "body": {
      "id": "W1-IN-1",
      "label": "IN 1",
      "type": "inbound",
      "trucks": 9,
      "pallets": 52,
      "queue": 2,
      "status": "open",
      "reason": null,
      "lastTs": 1797661388909
    }
  }
}</code></pre>
`}},server:{id:"server",cat:"operate",title:{en:"Server settings: security, saved data and real-data mode",si:"Server \u0DC3\u0DD0\u0D9A\u0DC3\u0DD4\u0DB8\u0DCA: \u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DCF\u0DC0, \u0DC3\u0DD4\u0DBB\u0DD0\u0D9A\u0DD2 \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DC4 \u0DC3\u0DD0\u0DB6\u0DD1-\u0DAF\u0DAD\u0DCA\u0DAD \u0DB8\u0DCF\u0DAF\u0DD2\u0DBD\u0DD2\u0DBA"},html:{en:`

<p>The demo server is also safe to run for real. All settings live in <code>data/server.json</code> and can be overridden with environment variables (the variable wins). Nothing needs to be installed.</p>

<div class="scroll"><table><tr><th><span>Variable</span></th><th><code>server.json</code></th><th><span>What it does</span></th></tr>
<tr><td><code>MODE=external</code></td><td><code>mode</code></td><td><span><b>Only your own data.</b> No simulated employees, vehicles, orders, stock changes or gate traffic. The map shows what you POST.</span></td></tr>
<tr><td><code>API_KEY=secret</code></td><td>-</td><td><span>Every <code>POST</code> must send the header <code>X-Api-Key: secret</code> (or <code>?key=secret</code>), otherwise HTTP 401. Reads stay open.</span></td></tr>
<tr><td><code>PROTECT_READS=1</code></td><td><code>security.protectReads</code></td><td><span>The key is needed for reads too. The browser stream cannot send headers, so use <code>baseUrl</code> + a proxy, or <code>?key=</code>.</span></td></tr>
<tr><td><code>RATE_LIMIT=1200</code></td><td><code>security.rateLimitPerMinute</code></td><td><span>Requests per minute for one address (the stream and <code>/api/health</code> are not counted). 0 = off. Over the limit: HTTP 429 with <code>Retry-After</code>.</span></td></tr>
<tr><td><code>CORS_ORIGIN=https://shop.example.com</code></td><td><code>security.corsOrigin</code></td><td><span>Which website may call the API from a browser (default <code>*</code> = any).</span></td></tr>
<tr><td><code>STATE_FILE=state/state.json</code></td><td><code>state.file</code></td><td><span><b>Saved data:</b> stock, gate counters and renamed people are written to this file (every <code>STATE_SAVE_SECONDS</code>, default 10) and loaded again at start. Empty = nothing is saved.</span></td></tr>
<tr><td><code>EXTERNAL_TIMEOUT=30</code></td><td><code>externalTimeoutSeconds</code></td><td><span>A row you pushed disappears if you do not refresh it within this many seconds (0 = it stays until <code>remove</code>).</span></td></tr></table></div>
<p><b>The right way to run it for real data:</b></p>
<div class="tabs" data-os="1">
<div class="tablist"><button type="button">Windows</button><button type="button">Linux</button><button type="button">macOS</button></div>
<div class="tabpanel"><pre data-lang="term"><code>> $env:MODE = "external"; $env:API_KEY = "change-me"; $env:STATE_FILE = "state/state.json"; $env:EXTERNAL_TIMEOUT = "30"
> npm start
Warehouse map server: http://127.0.0.1:5173/   [external data mode: nothing is simulated]   [API key required for POST]   [state saved to D:\\apps\\warehouse-package\\state\\state.json]</code></pre></div>
<div class="tabpanel"><pre data-lang="bash"><code>$ MODE=external API_KEY=change-me STATE_FILE=state/state.json EXTERNAL_TIMEOUT=30 npm start
Warehouse map server: http://127.0.0.1:5173/   [external data mode: nothing is simulated]   [API key required for POST]   [state saved to /opt/warehouse-package/state/state.json]</code></pre></div>
<div class="tabpanel"><pre data-lang="zsh"><code>$ MODE=external API_KEY=change-me STATE_FILE=state/state.json EXTERNAL_TIMEOUT=30 npm start
Warehouse map server: http://127.0.0.1:5173/   [external data mode: nothing is simulated]   [API key required for POST]   [state saved to /Users/you/warehouse-package/state/state.json]</code></pre></div>
</div>
<pre data-lang="http"><code>POST /api/live
X-Api-Key: change-me
{ "warehouse": "W1", "vehicles": [ { "id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "status": "to-pick" } ] }</code></pre>
<h3><span>In external mode an outside system drives the orders</span></h3>
<p>No simulated picker exists, so you tell the map how each order is going. Create it, then update its status. When the status reaches <code>delivering</code> (or later) the item has left the bin, so the stock goes down and the bay is recoloured; <code>done</code> counts it in the report.</p>

<pre data-lang="http"><code>POST /api/picks          { "warehouse": "W1", "sku": "ITM-004", "qty": 2 }          // 201 { "tasks": [ { "id": "PK-0001", "bay": "W1-R03-BY012", ... } ] }
POST /api/picks/update   { "warehouse": "W1", "id": "PK-0001", "status": "picking" }     // pending | assigned | picking
POST /api/picks/update   { "warehouse": "W1", "id": "PK-0001", "status": "delivering" } // the stock goes down here
POST /api/picks/update   { "warehouse": "W1", "id": "PK-0001", "status": "done" }       // packing | dispatching | done</code></pre>
<h3><span>Security: what is protected and what you must set</span></h3>
<p>The package was reviewed and attacked with real requests. These protections are built in; the table lists what is left for you to decide.</p>

<div class="scroll"><table><tr><th><span>Built in</span></th><th><span>How</span></th></tr>
<tr><td><span>Files outside the public folders cannot be downloaded</span></td><td><span>Only <code>viewer</code>, <code>src</code>, <code>data</code>, <code>dist</code>, <code>schema</code>, <code>docs</code>, <code>designer</code>. <code>..</code>, encoded slashes, backslashes, NUL, dot files and <code>data/server.json</code> are refused (tested).</span></td></tr>
<tr><td><span>Writes need the API key</span></td><td><span>Header <code>X-API-Key</code>, compared in constant time. A key in the address (<code>?key=</code>) works only for reads (the live stream cannot send headers).</span></td></tr>
<tr><td><span>No network listening without a key</span></td><td><span>With <code>HOST=0.0.0.0</code> and no <code>API_KEY</code> the server stops with a message (<code>ALLOW_NO_KEY=1</code> overrides it for a closed test network).</span></td></tr>
<tr><td><span>Limits</span></td><td><span>Request body 1 MB, 2000 rows per request, 5000 units per warehouse, 200 live streams, rate limit per address (default 1200 a minute).</span></td></tr>
<tr><td><span>Browser pages</span></td><td><span>Content-Security-Policy (own scripts only), <code>X-Frame-Options</code>, <code>Referrer-Policy</code>, <code>nosniff</code>. Errors never show internal text.</span></td></tr>
<tr><td><span>Text and numbers from your backend cannot become HTML</span></td><td><span>The map escapes every text and forces every number to be a number (tested with hostile data in every field). The designer allows only letters, digits and <code>_ . -</code> in ids and codes.</span></td></tr>
<tr><td><span>Dependencies</span></td><td><span>No runtime dependencies. <code>npm audit</code>: 0 vulnerabilities. The Docker image runs as the user <code>node</code> (not root) with a read-only app folder.</span></td></tr></table></div>
<div class="scroll"><table><tr><th><span>You decide</span></th><th><span>Recommendation</span></th></tr>
<tr><td><code>API_KEY</code></td><td><span>Always set it on a server other people can reach. Keep it in your backend, never in public browser code.</span></td></tr>
<tr><td><code>PROTECT_READS=1</code></td><td><span>By default anybody who can reach the server can read the live data (positions, names, mobile numbers). Turn this on for real data.</span></td></tr>
<tr><td><code>HIDE_PHONES=1</code></td><td><span>Employee mobile numbers are personal data. With this the server never sends them (the map then simply has no phone rows).</span></td></tr>
<tr><td><code>CORS_ORIGIN</code></td><td><span>Set your site instead of <code>*</code>.</span></td></tr>
<tr><td>https</td><td><span>Put the server behind nginx or a load balancer with a certificate; the API key and the data travel in clear text over plain http.</span></td></tr>
<tr><td><span>Behind a proxy</span></td><td><span>The rate limit counts per connecting address, so behind one proxy everybody shares one counter: limit there too.</span></td></tr>
<tr><td>CSP <code>'unsafe-inline'</code></td><td><span>The sample pages use inline scripts, so the policy allows them; your own pages should use a stricter policy.</span></td></tr></table></div>
<h3><span>Health and report</span></h3>
<pre data-lang="http"><code>GET /api/health                       // { ok, name, version, mode, uptimeSeconds, apiKeyRequired, persistence, rateLimitPerMinute }
GET /api/report?warehouse=W1          // orders by status, done since start, average cycle seconds, bins per stock level, gates, fleet</code></pre>
<p><code>/api/health</code> is for monitoring (Docker <code>HEALTHCHECK</code>, uptime tools, a load balancer). It needs no key and is never rate-limited.</p>

`,si:`


<p>Demo server \u0D91\u0D9A \u0DC3\u0DD0\u0DB6\u0DD1 \u0DBD\u0DD9\u0DC3 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7\u0DAD\u0DCA \u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DD2\u0DAD\u0DBA\u0DD2. \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DC3\u0DD0\u0D9A\u0DC3\u0DD4\u0DB8\u0DCA <code>data/server.json</code> \u0DC4\u0DD2 \u0D87\u0DAD, environment variables \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA override \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A (variable \u0D91\u0D9A \u0DA2\u0DBA\u0D9C\u0DB1\u0DD3). \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA install \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 \u0DB1\u0DD0\u0DAD.</p>
<div class="scroll"><table><tr><th><span>Variable</span></th><th><code>server.json</code></th><th><span>\u0D9A\u0DBB\u0DB1 \u0DAF\u0DDA</span></th></tr>
<tr><td><code>MODE=external</code></td><td><code>mode</code></td><td><span><b>\u0D94\u0DB6\u0DDA\u0DB8 \u0DAF\u0DAD\u0DCA\u0DAD \u0DB4\u0DB8\u0DAB\u0DD2.</b> \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DC5 \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA, vehicles, \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA, \u0DAD\u0DDC\u0D9C \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA\u0D9A\u0DB8\u0DCA, gate traffic \u0DB1\u0DD0\u0DAD. \u0D94\u0DB6 POST \u0D9A\u0DBB\u0DB1 \u0DAF\u0DDA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DDA \u0DB4\u0DD9\u0DB1\u0DDA.</span></td></tr>
<tr><td><code>API_KEY=secret</code></td><td>-</td><td><span>\u0DC4\u0DD0\u0DB8 <code>POST</code> \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 <code>X-Api-Key: secret</code> header \u0D91\u0D9A (\u0DC4\u0DDD <code>?key=secret</code>) \u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4\u0DBA, \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA HTTP 401. \u0D9A\u0DD2\u0DBA\u0DC0\u0DD3\u0DB8\u0DCA \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD\u0DC0 \u0DB4\u0DC0\u0DAD\u0DD3.</span></td></tr>
<tr><td><code>PROTECT_READS=1</code></td><td><code>security.protectReads</code></td><td><span>\u0D9A\u0DD2\u0DBA\u0DC0\u0DD3\u0DB8\u0DCA \u0DC3\u0DB3\u0DC4\u0DCF\u0DAD\u0DCA key \u0D91\u0D9A \u0D95\u0DB1. Browser stream \u0D91\u0D9A\u0DA7 headers \u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DB1\u0DDC\u0DC4\u0DD0\u0D9A, \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF proxy \u0D91\u0D9A\u0D9A\u0DCA \u0DC4\u0DDD <code>?key=</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>RATE_LIMIT=1200</code></td><td><code>security.rateLimitPerMinute</code></td><td><span>\u0D91\u0D9A \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA\u0D9A\u0DA7 \u0DC0\u0DD2\u0DB1\u0DCF\u0DA9\u0DD2\u0DBA\u0D9A\u0DA7 requests (stream \u0DC3\u0DC4 <code>/api/health</code> \u0D9C\u0DAB\u0DB1\u0DCA \u0DB1\u0DDC\u0D9C\u0DB1\u0DD3). 0 = \u0DB1\u0DD0\u0DAD. \u0DC3\u0DD3\u0DB8\u0DCF\u0DC0 \u0D89\u0D9A\u0DCA\u0DB8\u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7: <code>Retry-After</code> \u0DC3\u0DB8\u0D9F HTTP 429.</span></td></tr>
<tr><td><code>CORS_ORIGIN=https://shop.example.com</code></td><td><code>security.corsOrigin</code></td><td><span>\u0D9A\u0DD4\u0DB8\u0DB1 \u0DC0\u0DD9\u0DB6\u0DCA \u0D85\u0DA9\u0DC0\u0DD2\u0DBA\u0D9A\u0DA7 browser \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA API \u0D87\u0DB8\u0DAD\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2\u0DAF (\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA <code>*</code> = \u0D95\u0DB1\u0DD1\u0DB8).</span></td></tr>
<tr><td><code>STATE_FILE=state/state.json</code></td><td><code>state.file</code></td><td><span><b>\u0DC3\u0DD4\u0DBB\u0DD0\u0D9A\u0DD2 \u0DAF\u0DAD\u0DCA\u0DAD:</b> \u0DAD\u0DDC\u0D9C\u0DBA, gate \u0D9C\u0DAB\u0DB1\u0DCA \u0DC3\u0DC4 \u0DB1\u0DB8\u0DCA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DC5 \u0D85\u0DBA \u0DB8\u0DD9\u0DB8 \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0DA7 \u0DBD\u0DD2\u0DBA\u0DBA\u0DD2 (\u0DC3\u0DD1\u0DB8 <code>STATE_SAVE_SECONDS</code>, \u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA 10) \u0DC3\u0DC4 \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0DBA\u0DDA\u0DAF\u0DD3 \u0DB1\u0DD0\u0DC0\u0DAD load \u0D9A\u0DBB\u0DBA\u0DD2. \u0DC4\u0DD2\u0DC3\u0DCA = \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0DC3\u0DD4\u0DBB\u0D9A\u0DD2\u0DB1\u0DCA\u0DB1\u0DDA \u0DB1\u0DD0\u0DAD.</span></td></tr>
<tr><td><code>EXTERNAL_TIMEOUT=30</code></td><td><code>externalTimeoutSeconds</code></td><td><span>\u0D94\u0DB6 push \u0D9A\u0DC5 \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0D9A\u0DCA \u0DB8\u0DD9\u0DB8 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB \u0D9C\u0DAB\u0DB1 \u0D87\u0DAD\u0DD4\u0DC5\u0DAD \u0DBA\u0DC5\u0DD2 \u0DBA\u0DC0\u0DCF \u0DB1\u0DDC\u0DB8\u0DD0\u0DAD\u0DD2 \u0DB1\u0DB8\u0DCA \u0D85\u0DAD\u0DD4\u0DBB\u0DD4\u0DAF\u0DC4\u0DB1\u0DCA \u0DC0\u0DDA (0 = <code>remove</code> \u0DC0\u0DB1 \u0DAD\u0DD9\u0D9A\u0DCA \u0DB4\u0DC0\u0DAD\u0DD3).</span></td></tr></table></div>
<p><b>\u0DC3\u0DD0\u0DB6\u0DD1 \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DB3\u0DC4\u0DCF \u0DB1\u0DD2\u0DC0\u0DD0\u0DBB\u0DAF\u0DD2 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA:</b></p>
<div class="tabs" data-os="1">
<div class="tablist"><button type="button">Windows</button><button type="button">Linux</button><button type="button">macOS</button></div>
<div class="tabpanel"><pre data-lang="term"><code>> $env:MODE = "external"; $env:API_KEY = "change-me"; $env:STATE_FILE = "state/state.json"; $env:EXTERNAL_TIMEOUT = "30"
> npm start
Warehouse map server: http://127.0.0.1:5173/   [external data mode: nothing is simulated]   [API key required for POST]   [state saved to D:\\apps\\warehouse-package\\state\\state.json]</code></pre></div>
<div class="tabpanel"><pre data-lang="bash"><code>$ MODE=external API_KEY=change-me STATE_FILE=state/state.json EXTERNAL_TIMEOUT=30 npm start
Warehouse map server: http://127.0.0.1:5173/   [external data mode: nothing is simulated]   [API key required for POST]   [state saved to /opt/warehouse-package/state/state.json]</code></pre></div>
<div class="tabpanel"><pre data-lang="zsh"><code>$ MODE=external API_KEY=change-me STATE_FILE=state/state.json EXTERNAL_TIMEOUT=30 npm start
Warehouse map server: http://127.0.0.1:5173/   [external data mode: nothing is simulated]   [API key required for POST]   [state saved to /Users/you/warehouse-package/state/state.json]</code></pre></div>
</div>
<pre data-lang="http"><code>POST /api/live
X-Api-Key: change-me
{ "warehouse": "W1", "vehicles": [ { "id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "status": "to-pick" } ] }</code></pre>
<h3><span>External \u0DB8\u0DCF\u0DAF\u0DD2\u0DBD\u0DD2\u0DBA\u0DDA \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA \u0DB4\u0DCF\u0DBD\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1\u0DDA \u0DB4\u0DD2\u0DA7\u0DAD \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA\u0DBA\u0DD2</span></h3>

<p>\u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DC5 picker \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD\u0DD2 \u0DB1\u0DD2\u0DC3\u0DCF \u0DC4\u0DD0\u0DB8 \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0D9A\u0DCA\u0DB8 \u0D9A\u0DD9\u0DC3\u0DDA \u0DBA\u0DB1\u0DC0\u0DCF\u0DAF\u0DD0\u0DBA\u0DD2 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DA7 \u0D94\u0DB6 \u0D9A\u0DD2\u0DBA\u0DBA\u0DD2. \u0D91\u0DBA \u0DC3\u0DCF\u0DAF\u0DCF, \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0DAD\u0DAD\u0DCA\u0DAD\u0DCA\u0DC0\u0DBA \u0DBA\u0DCF\u0DC0\u0DAD\u0DCA\u0D9A\u0DCF\u0DBD\u0DD3\u0DB1 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0DAD\u0DAD\u0DCA\u0DAD\u0DCA\u0DC0\u0DBA <code>delivering</code> (\u0DC4\u0DDD \u0D8A\u0DA7 \u0DB4\u0DC3\u0DD4) \u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7 item \u0D91\u0D9A bin \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0D89\u0DC0\u0DAD\u0DCA \u0DC0\u0DD3 \u0D87\u0DAD, \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF \u0DAD\u0DDC\u0D9C\u0DBA \u0D85\u0DA9\u0DD4 \u0DC0\u0DD3 bay \u0D91\u0D9A \u0DB1\u0DD0\u0DC0\u0DAD \u0DB4\u0DCF\u0DA7 \u0DC0\u0DDA; <code>done</code> \u0DC0\u0DCF\u0DBB\u0DCA\u0DAD\u0DCF\u0DC0\u0DDA \u0D9C\u0DAB\u0DB1\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2.</p>
<pre data-lang="http"><code>POST /api/picks          { "warehouse": "W1", "sku": "ITM-004", "qty": 2 }          // 201 { "tasks": [ { "id": "PK-0001", "bay": "W1-R03-BY012", ... } ] }
POST /api/picks/update   { "warehouse": "W1", "id": "PK-0001", "status": "picking" }     // pending | assigned | picking
POST /api/picks/update   { "warehouse": "W1", "id": "PK-0001", "status": "delivering" } // the stock goes down here
POST /api/picks/update   { "warehouse": "W1", "id": "PK-0001", "status": "done" }       // packing | dispatching | done</code></pre>
<h3><span>\u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DCF\u0DC0: \u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DCF \u0DC0\u0DB1 \u0DAF\u0DDA \u0DC3\u0DC4 \u0D94\u0DB6 \u0DC3\u0DD0\u0D9A\u0DC3\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4 \u0DAF\u0DDA</span></h3>

<p>Package \u0D91\u0D9A \u0DC3\u0DB8\u0DCF\u0DBD\u0DDD\u0DA0\u0DB1\u0DBA \u0D9A\u0DBB \u0DC3\u0DD0\u0DB6\u0DD1 requests \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DB4\u0DC4\u0DBB \u0DAF\u0DD3 \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5\u0DCF. \u0DB8\u0DD9\u0DB8 \u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DCF\u0DC0\u0DB1\u0DCA \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DBB \u0D87\u0DAD; \u0D89\u0DAD\u0DD2\u0DBB\u0DD2\u0DBA \u0D94\u0DB6 \u0DAD\u0DD3\u0DBB\u0DAB\u0DBA \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 \u0DAF\u0DDA \u0DC0\u0D9C\u0DD4\u0DC0\u0DDA \u0D87\u0DAD.</p>
<div class="scroll"><table><tr><th><span>\u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA</span></th><th><span>\u0D9A\u0DD9\u0DC3\u0DDA\u0DAF</span></th></tr>
<tr><td><span>\u0DB4\u0DDC\u0DAF\u0DD4 \u0DC6\u0DDD\u0DBD\u0DCA\u0DA9\u0DBB \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DB4\u0DD2\u0DA7\u0DAD \u0D9C\u0DDC\u0DB1\u0DD4 \u0DB6\u0DCF\u0D9C\u0DAD \u0DB1\u0DDC\u0DC4\u0DD0\u0D9A</span></td><td><span><code>viewer</code>, <code>src</code>, <code>data</code>, <code>dist</code>, <code>schema</code>, <code>docs</code>, <code>designer</code> \u0DB4\u0DB8\u0DAB\u0DD2. <code>..</code>, \u0D9A\u0DDA\u0DAD\u0D9C\u0DAD slashes, backslashes, NUL, dot \u0D9C\u0DDC\u0DB1\u0DD4 \u0DC3\u0DC4 <code>data/server.json</code> \u0DB4\u0DCA\u200D\u0DBB\u0DAD\u0DD2\u0D9A\u0DCA\u0DC2\u0DDA\u0DB4 \u0D9A\u0DBB\u0DBA\u0DD2 (\u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB \u0D87\u0DAD).</span></td></tr>
<tr><td><span>Writes \u0DC0\u0DBD\u0DA7 API key \u0D91\u0D9A \u0D95\u0DB1</span></td><td><span>Header <code>X-API-Key</code>, \u0DB1\u0DD2\u0DBA\u0DAD \u0D9A\u0DCF\u0DBD\u0DBA\u0D9A\u0DD2\u0DB1\u0DCA \u0DC3\u0D82\u0DC3\u0DB1\u0DCA\u0DAF\u0DB1\u0DBA. \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA\u0DDA key \u0D91\u0D9A (<code>?key=</code>) reads \u0DC3\u0DB3\u0DC4\u0DCF \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA (\u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 stream \u0D91\u0D9A\u0DA7 headers \u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DB1\u0DDC\u0DC4\u0DD0\u0D9A).</span></td></tr>
<tr><td><span>Key \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0 network \u0D91\u0D9A\u0DDA \u0DC3\u0DC0\u0DB1\u0DCA \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1\u0DDA \u0DB1\u0DD0\u0DC4\u0DD0</span></td><td><span><code>HOST=0.0.0.0</code> \u0DC3\u0DC4 <code>API_KEY</code> \u0DB1\u0DD0\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7 server \u0D91\u0D9A \u0DB4\u0DAB\u0DD2\u0DC0\u0DD2\u0DA9\u0DBA\u0D9A\u0DCA \u0DC3\u0DB8\u0D9F \u0DB1\u0DC0\u0DAD\u0DD3 (\u0DC0\u0DC3\u0DCF \u0DAF\u0DD0\u0DB8\u0DD6 test network \u0D91\u0D9A\u0D9A\u0DA7 <code>ALLOW_NO_KEY=1</code>).</span></td></tr>
<tr><td><span>\u0DC3\u0DD3\u0DB8\u0DCF</span></td><td><span>Request body 1 MB, request \u0D91\u0D9A\u0D9A\u0DA7 \u0DB4\u0DDA\u0DC5\u0DD2 2000, \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DA7 \u0D92\u0D9A\u0D9A 5000, \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 streams 200, \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA\u0D9A\u0DA7 rate limit (\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA \u0DC0\u0DD2\u0DB1\u0DCF\u0DA9\u0DD2\u0DBA\u0D9A\u0DA7 1200).</span></td></tr>
<tr><td><span>Browser \u0DB4\u0DD2\u0DA7\u0DD4</span></td><td><span>Content-Security-Policy (\u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA scripts \u0DB4\u0DB8\u0DAB\u0DD2), <code>X-Frame-Options</code>, <code>Referrer-Policy</code>, <code>nosniff</code>. \u0DAF\u0DDD\u0DC2 \u0DC0\u0DBD \u0D85\u0DB7\u0DCA\u200D\u0DBA\u0DB1\u0DCA\u0DAD\u0DBB \u0DB4\u0DD9\u0DC5 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1\u0DCA\u0DB1\u0DDA \u0DB1\u0DD0\u0DC4\u0DD0.</span></td></tr>
<tr><td><span>\u0D94\u0DB6\u0DDA backend \u0D91\u0D9A\u0DDA \u0DB4\u0DD9\u0DC5 \u0DC3\u0DC4 \u0D85\u0D82\u0D9A HTML \u0DB6\u0DC0\u0DA7 \u0DB4\u0DAD\u0DCA \u0DC0\u0DD2\u0DBA \u0DB1\u0DDC\u0DC4\u0DD0\u0D9A</span></td><td><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC4\u0DD0\u0DB8 \u0DB4\u0DD9\u0DC5\u0D9A\u0DCA\u0DB8 escape \u0D9A\u0DBB \u0DC4\u0DD0\u0DB8 \u0D85\u0D82\u0D9A\u0DBA\u0D9A\u0DCA\u0DB8 \u0D85\u0D82\u0D9A\u0DBA\u0D9A\u0DCA \u0DC0\u0DD3\u0DB8\u0DA7 \u0DB6\u0DBD \u0D9A\u0DBB\u0DBA\u0DD2 (\u0DC4\u0DD0\u0DB8 \u0D9A\u0DCA\u0DC2\u0DDA\u0DAD\u0DCA\u200D\u0DBB\u0DBA\u0D9A\u0DB8 \u0D85\u0DB1\u0DD2\u0DC2\u0DCA\u0DA7 \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DB8\u0D9F \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB \u0D87\u0DAD). Designer \u0DC4\u0DD2 ids \u0DC3\u0DC4 codes \u0DC0\u0DBD \u0D85\u0D9A\u0DD4\u0DBB\u0DD4, \u0D89\u0DBD\u0D9A\u0DCA\u0D9A\u0DB8\u0DCA \u0DC3\u0DC4 <code>_ . -</code> \u0DB4\u0DB8\u0DAB\u0DD2.</span></td></tr>
<tr><td><span>Dependencies</span></td><td><span>Runtime dependencies \u0DB1\u0DD0\u0DAD. <code>npm audit</code>: \u0DAF\u0DD4\u0DBB\u0DCA\u0DC0\u0DBD\u0DAD\u0DCF 0. Docker image \u0D91\u0D9A root \u0DB1\u0DDC\u0DC0 <code>node</code> \u0DB4\u0DBB\u0DD2\u0DC1\u0DD3\u0DBD\u0D9A\u0DBA\u0DCF \u0DBD\u0DD9\u0DC3, \u0D9A\u0DD2\u0DBA\u0DC0\u0DD3\u0DB8-\u0DB4\u0DB8\u0DAB\u0D9A\u0DCA app \u0DC6\u0DDD\u0DBD\u0DCA\u0DA9\u0DBB\u0DBA\u0D9A\u0DCA \u0DC3\u0DB8\u0D9F \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DDA.</span></td></tr></table></div>
<div class="scroll"><table><tr><th><span>\u0D94\u0DB6 \u0DAD\u0DD3\u0DBB\u0DAB\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1</span></th><th><span>\u0DB1\u0DD2\u0DBB\u0DCA\u0DAF\u0DDA\u0DC1\u0DBA</span></th></tr>
<tr><td><code>API_KEY</code></td><td><span>\u0D85\u0DB1\u0DCA \u0D85\u0DBA\u0DA7 \u0DC5\u0D9F\u0DCF \u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2 server \u0D91\u0D9A\u0D9A \u0DB1\u0DD2\u0DAD\u0DBB\u0DB8 \u0DC3\u0D9A\u0DC3\u0DB1\u0DCA\u0DB1. \u0D91\u0DBA \u0D94\u0DB6\u0DDA backend \u0D91\u0D9A\u0DDA \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1, public browser \u0D9A\u0DDA\u0DAD\u0DBA\u0DDA \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD2\u0DA7\u0D9A \u0DB1\u0DDC\u0DC0\u0DDA.</span></td></tr>
<tr><td><code>PROTECT_READS=1</code></td><td><span>\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA server \u0D91\u0D9A\u0DA7 \u0DC5\u0D9F\u0DCF \u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2 \u0D95\u0DB1\u0DD1\u0DB8 \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DD4\u0DA7 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD (\u0DC3\u0DCA\u0DAE\u0DCF\u0DB1, \u0DB1\u0DB8\u0DCA, mobile \u0D85\u0D82\u0D9A) \u0D9A\u0DD2\u0DBA\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A. \u0DC3\u0DD0\u0DB6\u0DD1 \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DB3\u0DC4\u0DCF \u0DB8\u0DD9\u0DBA on \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>HIDE_PHONES=1</code></td><td><span>\u0DC3\u0DDA\u0DC0\u0D9A mobile \u0D85\u0D82\u0D9A \u0DB4\u0DD4\u0DAF\u0DCA\u0D9C\u0DBD\u0DD2\u0D9A \u0DAF\u0DAD\u0DCA\u0DAD\u0DBA\u0DD2. \u0DB8\u0DD9\u0DBA\u0DD2\u0DB1\u0DCA server \u0D91\u0D9A \u0D92\u0DC0\u0DCF \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD2\u0DA7\u0D9A \u0DB1\u0DDC\u0DBA\u0DC0\u0DBA\u0DD2 (\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DDA phone \u0DB4\u0DDA\u0DC5\u0DD2 \u0DB1\u0DDC\u0DB4\u0DD9\u0DB1\u0DDA).</span></td></tr>
<tr><td><code>CORS_ORIGIN</code></td><td><span><code>*</code> \u0DC0\u0DD9\u0DB1\u0DD4\u0DC0\u0DA7 \u0D94\u0DB6\u0DDA \u0D85\u0DA9\u0DC0\u0DD2\u0DBA \u0DC3\u0D9A\u0DC3\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td>https</td><td><span>Certificate \u0D91\u0D9A\u0D9A\u0DCA \u0DC3\u0DC4\u0DD2\u0DAD nginx \u0DC4\u0DDD load balancer \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3 server \u0D91\u0D9A \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1; \u0DC3\u0DBB\u0DBD http \u0DC4\u0DD2 API key \u0D91\u0D9A \u0DC3\u0DC4 \u0DAF\u0DAD\u0DCA\u0DAD \u0DB4\u0DD0\u0DC4\u0DD0\u0DAF\u0DD2\u0DBD\u0DD2 \u0DB4\u0DD9\u0DC5\u0DD9\u0DB1\u0DCA \u0DBA\u0DBA\u0DD2.</span></td></tr>
<tr><td><span>Proxy \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3</span></td><td><span>Rate limit \u0D91\u0D9A \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0 \u0DC0\u0DB1 \u0DBD\u0DD2\u0DB4\u0DD2\u0DB1\u0DBA\u0D9A\u0DA7 \u0D9C\u0DAB\u0DB1\u0DCA \u0D9A\u0DBB\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF proxy \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3 \u0DC3\u0DD0\u0DB8\u0DAF\u0DD9\u0DB1\u0DCF\u0DB8 \u0D91\u0D9A\u0DB8 \u0D9C\u0DAB\u0D9A\u0DBA\u0D9A\u0DCA \u0DB6\u0DD9\u0DAF\u0DCF \u0D9C\u0DB1\u0DD3: \u0D91\u0DC4\u0DD2\u0DAF \u0DC3\u0DD3\u0DB8\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td>CSP <code>'unsafe-inline'</code></td><td><span>Sample \u0DB4\u0DD2\u0DA7\u0DD4 inline scripts \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF policy \u0D91\u0D9A \u0D92\u0DC0\u0DCF\u0DA7 \u0D89\u0DA9 \u0DAF\u0DD9\u0DBA\u0DD2; \u0D94\u0DB6\u0DDA\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4 \u0DC0\u0DBD\u0DA7 \u0DC0\u0DA9\u0DCF \u0DAF\u0DD0\u0DA9\u0DD2 policy \u0D91\u0D9A\u0D9A\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr></table></div>
<h3><span>Health \u0DC3\u0DC4 \u0DC0\u0DCF\u0DBB\u0DCA\u0DAD\u0DCF\u0DC0</span></h3>
<pre data-lang="http"><code>GET /api/health                       // { ok, name, version, mode, uptimeSeconds, apiKeyRequired, persistence, rateLimitPerMinute }
GET /api/report?warehouse=W1          // orders by status, done since start, average cycle seconds, bins per stock level, gates, fleet</code></pre>

<p><code>/api/health</code> \u0D85\u0DB0\u0DD3\u0D9A\u0DCA\u0DC2\u0DAB\u0DBA \u0DC3\u0DB3\u0DC4\u0DCF\u0DBA (Docker <code>HEALTHCHECK</code>, uptime tools, load balancer \u0D91\u0D9A\u0D9A\u0DCA). \u0D91\u0DBA\u0DA7 key \u0D91\u0D9A\u0D9A\u0DCA \u0D95\u0DB1 \u0DB1\u0DD0\u0DAD, \u0DC3\u0DC4 rate limit \u0DB1\u0DDC\u0DC0\u0DDA.</p>
`}},gates:{id:"gates",cat:"features",title:{en:"Gates (IN and OUT)",si:"Gates (IN \u0DC3\u0DC4 OUT)"},html:{en:`

<ul><li>Every warehouse has <b>3 or 5 IN</b> and <b>3 or 5 OUT</b> gates, set into the wall with a door opening.</li><li>Colours: IN = soft green, OUT = soft slate grey; white background, only the border, icon and text are coloured. The badge shows the truck count.</li><li>Each gate is <code>open</code> or <code>closed</code>. A closed gate is grey, dashed and struck through; it gets no trucks and no deliveries, and its tooltip says <b>"Closed because ..."</b> with the reason.</li><li>If every OUT gate is closed, vehicles keep the item until one opens.</li></ul>

<p>Open or close one (the reason is stored and shown):</p>
<pre data-lang="http"><code>POST /api/gates/events
{"gate":"W1-OUT-2","status":"closed","reason":"Dock leveller under repair"}</code></pre>
<p>Data: <code>warehouses.json</code> &rarr; <code>docks[]</code> (<code>status</code>, <code>closedReason</code>); live: <code>/api/live</code> &rarr; <code>gates[]</code>.</p>

`,si:`


<ul><li>\u0DC4\u0DD0\u0DB8 \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DA7\u0DB8 <b>IN gates 3\u0D9A\u0DCA \u0DC4\u0DDD 5\u0D9A\u0DCA</b> \u0DC3\u0DC4 <b>OUT gates 3\u0D9A\u0DCA \u0DC4\u0DDD 5\u0D9A\u0DCA</b> \u0D87\u0DAD; \u0D92\u0DC0\u0DCF \u0DB6\u0DD2\u0DAD\u0DCA\u0DAD\u0DD2\u0DBA\u0DDA \u0DAF\u0DDC\u0DBB \u0DC0\u0DD2\u0DC0\u0DBB\u0DBA\u0D9A\u0DCA \u0DC3\u0DC4\u0DD2\u0DAD\u0DC0 \u0DB4\u0DD2\u0DC4\u0DD2\u0DA7\u0DCF \u0D87\u0DAD.</li><li>\u0DC0\u0DBB\u0DCA\u0DAB: IN = \u0DBD\u0DCF \u0D9A\u0DDC\u0DC5, OUT = \u0DBD\u0DCF \u0D85\u0DC5\u0DD4-\u0DB1\u0DD2\u0DBD\u0DCA; \u0DB4\u0DC3\u0DD4\u0DB6\u0DD2\u0DB8 \u0DC3\u0DD4\u0DAF\u0DD4, border, icon \u0DC3\u0DC4 \u0D85\u0D9A\u0DD4\u0DBB\u0DD4 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DB4\u0DCF\u0DA7. Badge \u0D91\u0D9A\u0DD9\u0DB1\u0DCA trucks \u0D9C\u0DAB\u0DB1 \u0DB4\u0DD9\u0DB1\u0DDA.</li><li>\u0DC4\u0DD0\u0DB8 gate \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 <code>open</code> \u0DC4\u0DDD <code>closed</code>. \u0DC0\u0DC3\u0DCF \u0D87\u0DAD\u0DD2 gate \u0D91\u0D9A \u0D85\u0DC5\u0DD4, dashed \u0DC3\u0DC4 \u0D9A\u0DB4\u0DCF \u0D87\u0DAD; \u0D91\u0DBA\u0DA7 trucks \u0DC4\u0DDD \u0DB6\u0DD9\u0DAF\u0DCF\u0DC4\u0DD0\u0DBB\u0DD3\u0DB8\u0DCA \u0DB1\u0DD0\u0DAD; tooltip \u0D91\u0D9A\u0DDA <b>"Closed because ..."</b> \u0DBD\u0DD9\u0DC3 \u0DC4\u0DDA\u0DAD\u0DD4\u0DC0 \u0DB4\u0DD9\u0DB1\u0DDA.</li><li>\u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 OUT gates \u0DC0\u0DC3\u0DCF \u0D87\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA \u0D91\u0D9A\u0D9A\u0DCA \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0DC0\u0DB1 \u0DAD\u0DD9\u0D9A\u0DCA vehicles item \u0D91\u0D9A \u0DBB\u0DB3\u0DC0\u0DCF \u0D9C\u0DB1\u0DD3.</li></ul>
<p>\u0D91\u0D9A\u0D9A\u0DCA \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD / \u0DC0\u0DC3\u0DB1\u0DCA\u0DB1 (\u0DC4\u0DDA\u0DAD\u0DD4\u0DC0 \u0DC3\u0DD4\u0DBB\u0D9A\u0DD3 \u0DC3\u0DC4 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2):</p>
<pre data-lang="http"><code>POST /api/gates/events
{"gate":"W1-OUT-2","status":"closed","reason":"Dock leveller under repair"}</code></pre>

<p>\u0DAF\u0DAD\u0DCA\u0DAD: <code>warehouses.json</code> &rarr; <code>docks[]</code> (<code>status</code>, <code>closedReason</code>); \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3: <code>/api/live</code> &rarr; <code>gates[]</code>.</p>
`}},roads:{id:"roads",cat:"features",title:{en:"Roads and traffic side",si:"\u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DC3\u0DC4 \u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD"},html:{en:`

<svg class="dg" viewBox="0 0 900 250" role="img" aria-label="Go and come roads">
<rect class="gg" x="10" y="70" width="104" height="110" rx="6"/><text class="b mid" x="62" y="120">Rest room</text><text class="sm mid" x="62" y="140" data-en="employees wait" data-si="\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA \u0DB6\u0DBD\u0DCF \u0DC3\u0DD2\u0DA7\u0DD3"></text>
<rect class="am" x="786" y="70" width="104" height="110" rx="6"/><text class="b mid" x="838" y="120" data-en="Racks, bays" data-si="Racks, bays"></text><text class="sm mid" x="838" y="140" data-en="items to pick" data-si="pick \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 items"></text>
<rect class="bg" x="130" y="92" width="640" height="66"/><path class="ln ds" d="M130 125H770"/>
<path class="go" d="M140 107H760"/><path class="co" d="M760 143H140"/>
<text class="b" x="140" y="82" style="fill:#2f6bd6" data-en="GO (dashed): away from the rest room, to the bays" data-si="GO (dashed): rest room \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0D88\u0DAD\u0DA7, bays \u0DC0\u0DD9\u0DAD"></text>
<text class="b" x="140" y="182" style="fill:#d92d3a" data-en="COME (solid): back to the rest room, to the packing station" data-si="COME (solid): rest room \u0D91\u0D9A\u0DA7 / packing station \u0D91\u0D9A\u0DA7 \u0D86\u0DB4\u0DC3\u0DD4"></text>
<path class="ln" d="M780 125V107M786 107H774M786 125H774"/><text class="sm" x="140" y="208" data-en="each road is 0.6 m from the aisle centre line, 1.2 m apart" data-si="\u0DC4\u0DD0\u0DB8 \u0DB4\u0DCF\u0DBB\u0D9A\u0DCA\u0DB8 aisle \u0DB8\u0DD0\u0DAF \u0DBB\u0DDA\u0D9B\u0DCF\u0DC0\u0DDA \u0DC3\u0DD2\u0DA7 0.6 m, \u0D91\u0D9A\u0DD2\u0DB1\u0DD9\u0D9A\u0DA7 1.2 m"></text>
<text class="sm" x="140" y="228" data-en="keep left (leftHand = 1): the go road is on the left of the travel direction" data-si="\u0DC0\u0DB8\u0DD9\u0DB1\u0DCA (leftHand = 1): go \u0DB4\u0DCF\u0DBB \u0D9C\u0DB8\u0DB1\u0DCA \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0\u0DDA \u0DC0\u0DB8\u0DCA \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD\u0DDA"></text>
</svg>
<ul><li>Every aisle is <b>two one-way roads</b>, each a 1 px line, only 1.2 m apart. <b>Go = dashed</b>, <b>come = solid</b>. Roads join with curved corners; no arrows are drawn.</li><li><b>Go leads away from the rest room, come leads back.</b> Going out to pick mostly uses the dashed road, coming back the solid one. While picking, a vehicle or employee always stands on the go (dashed) road.</li><li>Forklifts, robots <b>and employees</b> all use the same roads. Rest room, packing stations, parking and cart stands each have a short road from an aisle. All roads form one connected network (checked by <code>validate</code>).</li><li><b>Which side to keep</b> comes from the country of the warehouse (<code>data/countries.json</code>): <code>leftHand</code> <b>1 = keep left</b>, <b>0 = keep right</b>. Sri Lanka and the United Kingdom both drive on the left, so both are 1. The header shows "keep left / keep right"; when it changes the map redraws and vehicles switch side.</li></ul>

<pre data-lang="http"><code>GET  /api/traffic
POST /api/traffic {"warehouse":"W3","country":"US"}
POST /api/traffic {"warehouse":"W1","leftHand":0}
POST /api/traffic {"side":"right"}          // all warehouses</code></pre>
`,si:`

<svg class="dg" viewBox="0 0 900 250" role="img" aria-label="Go and come roads">
<rect class="gg" x="10" y="70" width="104" height="110" rx="6"/><text class="b mid" x="62" y="120">Rest room</text><text class="sm mid" x="62" y="140" data-en="employees wait" data-si="\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA \u0DB6\u0DBD\u0DCF \u0DC3\u0DD2\u0DA7\u0DD3"></text>
<rect class="am" x="786" y="70" width="104" height="110" rx="6"/><text class="b mid" x="838" y="120" data-en="Racks, bays" data-si="Racks, bays"></text><text class="sm mid" x="838" y="140" data-en="items to pick" data-si="pick \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 items"></text>
<rect class="bg" x="130" y="92" width="640" height="66"/><path class="ln ds" d="M130 125H770"/>
<path class="go" d="M140 107H760"/><path class="co" d="M760 143H140"/>
<text class="b" x="140" y="82" style="fill:#2f6bd6" data-en="GO (dashed): away from the rest room, to the bays" data-si="GO (dashed): rest room \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0D88\u0DAD\u0DA7, bays \u0DC0\u0DD9\u0DAD"></text>
<text class="b" x="140" y="182" style="fill:#d92d3a" data-en="COME (solid): back to the rest room, to the packing station" data-si="COME (solid): rest room \u0D91\u0D9A\u0DA7 / packing station \u0D91\u0D9A\u0DA7 \u0D86\u0DB4\u0DC3\u0DD4"></text>
<path class="ln" d="M780 125V107M786 107H774M786 125H774"/><text class="sm" x="140" y="208" data-en="each road is 0.6 m from the aisle centre line, 1.2 m apart" data-si="\u0DC4\u0DD0\u0DB8 \u0DB4\u0DCF\u0DBB\u0D9A\u0DCA\u0DB8 aisle \u0DB8\u0DD0\u0DAF \u0DBB\u0DDA\u0D9B\u0DCF\u0DC0\u0DDA \u0DC3\u0DD2\u0DA7 0.6 m, \u0D91\u0D9A\u0DD2\u0DB1\u0DD9\u0D9A\u0DA7 1.2 m"></text>
<text class="sm" x="140" y="228" data-en="keep left (leftHand = 1): the go road is on the left of the travel direction" data-si="\u0DC0\u0DB8\u0DD9\u0DB1\u0DCA (leftHand = 1): go \u0DB4\u0DCF\u0DBB \u0D9C\u0DB8\u0DB1\u0DCA \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0\u0DDA \u0DC0\u0DB8\u0DCA \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD\u0DDA"></text>
</svg>

<ul><li>\u0DC4\u0DD0\u0DB8 aisle \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 <b>\u0D91\u0D9A\u0DCA \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0\u0D9A\u0DA7 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DBA\u0DB1 \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DAF\u0DD9\u0D9A\u0D9A\u0DD2</b>; \u0D92 \u0D91\u0D9A\u0DCA \u0D91\u0D9A\u0DCA 1 px \u0DBB\u0DDA\u0D9B\u0DCF\u0DC0\u0D9A\u0DD2, \u0D91\u0D9A\u0DD2\u0DB1\u0DD9\u0D9A\u0DA7 1.2 m \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0D88\u0DAD\u0DD2\u0DB1\u0DCA. <b>Go = dashed</b>, <b>come = solid</b>. \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0D91\u0D9A\u0DAD\u0DD4 \u0DC0\u0DB1 \u0DAD\u0DD0\u0DB1\u0DCA \u0DC0\u0D9A\u0DCA\u200D\u0DBB \u0D9A\u0DDC\u0DB1\u0DCA\u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0 \u0DC0\u0DDA; \u0D8A\u0DAD\u0DBD \u0DB1\u0DD0\u0DAD.</li><li><b>Go \u0DBA\u0DB1\u0DD4 rest room \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0D88\u0DAD\u0DA7, come \u0D86\u0DB4\u0DC3\u0DD4 \u0D91\u0DB1 \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0\u0DBA\u0DD2.</b> Pick \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 \u0DBA\u0DCF\u0DB8 \u0DB6\u0DDC\u0DC4\u0DDD\u0DC0\u0DD2\u0DA7 dashed \u0DB4\u0DCF\u0DBB\u0DD9\u0DB1\u0DCA, \u0D86\u0DB4\u0DC3\u0DD4 \u0D91\u0DB1\u0DCA\u0DB1\u0DDA solid \u0DB4\u0DCF\u0DBB\u0DD9\u0DB1\u0DCA. Pick \u0D9A\u0DBB\u0DB1 \u0DC0\u0DD2\u0DA7 vehicle \u0D91\u0D9A \u0DC4\u0DDD \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF \u0DC3\u0DD0\u0DB8\u0DC0\u0DD2\u0DA7\u0DB8 go (dashed) \u0DB4\u0DCF\u0DBB\u0DDA \u0DB1\u0DAD\u0DBB \u0DC0\u0DD9\u0DBA\u0DD2.</li><li>Forklifts, robots <b>\u0DC3\u0DC4 \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA</b> \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DAF\u0DD9\u0DB1\u0DCF\u0DB8 \u0D91\u0D9A\u0DB8 \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2. Rest room, packing stations, parking \u0DC3\u0DC4 cart stands \u0DC4\u0DD0\u0DB8 \u0D91\u0D9A\u0D9A\u0DA7\u0DB8 aisle \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0D9A\u0DD9\u0DA7\u0DD2 \u0DB4\u0DCF\u0DBB\u0D9A\u0DCA \u0D87\u0DAD. \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0D91\u0D9A \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0 \u0DA2\u0DCF\u0DBD\u0DBA\u0D9A\u0DD2 (<code>validate</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2).</li><li><b>\u0D9A\u0DD4\u0DB8\u0DB1 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD\u0DD9\u0DB1\u0DCA \u0DBA\u0DCF \u0DBA\u0DD4\u0DAD\u0DD4\u0DAF</b> \u0DBA\u0DB1\u0DCA\u0DB1 \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0DDA \u0DBB\u0DA7 \u0D85\u0DB1\u0DD4\u0DC0 (<code>data/countries.json</code>): <code>leftHand</code> <b>1 = \u0DC0\u0DB8\u0DD9\u0DB1\u0DCA</b>, <b>0 = \u0DAF\u0D9A\u0DD4\u0DAB\u0DD9\u0DB1\u0DCA</b>. \u0DC1\u0DCA\u200D\u0DBB\u0DD3 \u0DBD\u0D82\u0D9A\u0DCF\u0DC0 \u0DC3\u0DC4 \u0D91\u0D9A\u0DCA\u0DC3\u0DAD\u0DCA \u0DBB\u0DCF\u0DA2\u0DB0\u0DCF\u0DB1\u0DD2\u0DBA \u0DAF\u0DD9\u0D9A\u0DB8 \u0DC0\u0DB8\u0DD9\u0DB1\u0DCA \u0DBA\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF \u0DAF\u0DD9\u0D9A\u0DA7\u0DB8 1. Header \u0D91\u0D9A\u0DDA "keep left / keep right" \u0DB4\u0DD9\u0DB1\u0DDA; \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB1\u0DD0\u0DC0\u0DAD \u0D87\u0DB3\u0DD9\u0DBA\u0DD2, vehicles \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2.</li></ul>
<pre data-lang="http"><code>GET  /api/traffic
POST /api/traffic {"warehouse":"W3","country":"US"}
POST /api/traffic {"warehouse":"W1","leftHand":0}
POST /api/traffic {"side":"right"}          // all warehouses</code></pre>
`}},fleet:{id:"fleet",cat:"features",title:{en:"People, vehicles and carts",si:"\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA, vehicles \u0DC3\u0DC4 carts"},html:{en:`

<table><tr><th><span>Who</span></th><th><span>Code / name</span></th><th><span>Notes</span></th></tr>
<tr><td><span>Employee</span></td><td><code>EMP-001</code> ... / <span>person name</span></td><td><span>Tooltip: name, employee no., role, shift, cart, task. Waits in the rest room when there is no work.</span></td></tr>
<tr><td>Forklift</td><td><code>FL-01</code> ... / Forklift 01</td><td><span>Parked in its slot until there is work. A driver (an employee) comes to it.</span></td></tr>
<tr><td>Robot (AGV)</td><td><code>RB-01</code> ... / Robot 01</td><td><span>Takes the smallest orders. Tooltip: battery, state, mode, model.</span></td></tr>
<tr><td>Hand cart</td><td><code>CT-01</code> ... / Cart 01</td><td><span>Not a vehicle. An employee pushes it. Stored in cart stands.</span></td></tr></table>
<h3><span>Forklift drivers</span></h3>
<svg class="dg" viewBox="0 0 900 170" role="img" aria-label="Forklift driver">
<rect class="am" x="0" y="20" width="130" height="86" rx="6"/><text class="b mid" x="65" y="46">1</text><text class="sm mid" x="65" y="68" data-en="Order needs a" data-si="\u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DA7"></text><text class="sm mid" x="65" y="84" data-en="forklift" data-si="forklift \u0D91\u0D9A\u0D9A\u0DCA \u0D95\u0DB1"></text>
<rect class="gg" x="154" y="20" width="130" height="86" rx="6"/><text class="b mid" x="219" y="46">2</text><text class="sm mid" x="219" y="68" data-en="Nearest free employee" data-si="\u0DC5\u0D9F\u0DB8 \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF"></text><text class="sm mid" x="219" y="84" data-en="leaves the rest room" data-si="rest room \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DD2\u0DA7\u0DC0\u0DDA"></text>
<rect class="gg" x="308" y="20" width="130" height="86" rx="6"/><text class="b mid" x="373" y="46">3</text><text class="sm mid" x="373" y="68" data-en="Walks to the" data-si="forklift \u0D91\u0D9A\u0DDA"></text><text class="sm mid" x="373" y="84" data-en="parking slot" data-si="parking slot \u0D91\u0D9A\u0DA7 \u0D87\u0DC0\u0DD2\u0DAF\u0DBA\u0DD2"></text>
<rect class="bb" x="462" y="20" width="130" height="86" rx="6"/><text class="b mid" x="527" y="46">4</text><text class="sm mid" x="527" y="68" data-en="Gets on: drawn as" data-si="\u0DB1\u0D9C\u0DD3: forklift \u0D91\u0D9A"></text><text class="sm mid" x="527" y="84" data-en="the forklift + name" data-si="\u0DBD\u0DD9\u0DC3 + \u0DB1\u0DB8 \u0D87\u0DB3\u0DDA"></text>
<rect class="bb" x="616" y="20" width="130" height="86" rx="6"/><text class="b mid" x="681" y="46">5</text><text class="sm mid" x="681" y="68" data-en="Drives, picks," data-si="\u0DBB\u0DD2\u0DBA \u0DB4\u0DAF\u0DC0\u0DBA\u0DD2, pick \u0D9A\u0DBB\u0DBA\u0DD2,"></text><text class="sm mid" x="681" y="84" data-en="delivers" data-si="\u0DB6\u0DCF\u0DBB \u0DAF\u0DD9\u0DBA\u0DD2"></text>
<rect class="gg" x="770" y="20" width="130" height="86" rx="6"/><text class="b mid" x="835" y="46">6</text><text class="sm mid" x="835" y="68" data-en="Parks; driver walks" data-si="\u0DB1\u0DC0\u0DAD\u0DCA\u0DC0\u0DBA\u0DD2; \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DCF"></text><text class="sm mid" x="835" y="84" data-en="back to rest room" data-si="rest room \u0D91\u0D9A\u0DA7 \u0DBA\u0DBA\u0DD2"></text>
<path class="ar" d="M130 63H152"/><path class="ar" d="M284 63H306"/><path class="ar" d="M438 63H460"/><path class="ar" d="M592 63H614"/><path class="ar" d="M746 63H768"/>
<text class="sm" x="0" y="140" data-en="If nobody is free in the rest room, the forklift does not take the order." data-si="rest room \u0D91\u0D9A\u0DDA \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD9\u0D9A\u0DCA \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA forklift \u0D91\u0D9A \u0D87\u0DAB\u0DC0\u0DD4\u0DB8 \u0DB1\u0DDC\u0D9C\u0DB1\u0DD3."></text>
</svg>
<p>A forklift has no permanent driver. When it gets an order, the free employee with the shortest walk comes from the rest room to the forklift's parking slot and drives it; he is then drawn <b>as the forklift</b> with his name under it. After the work the forklift parks and the driver walks back to the rest room (or takes the next order). If nobody is free, the forklift takes no work.</p>

<h3><span>Change the counts while it runs</span></h3>
<pre data-lang="http"><code>GET  /api/fleet?warehouse=W1      // counts, capacity, every entity with code and name
POST /api/fleet {"warehouse":"W1","employees":45,"forklifts":20,"robots":6,"carts":16}
POST /api/identity {"code":"EMP-003","name":"Ayesha Khan"}</code></pre>
<p>New forklifts and robots appear in free parking slots, employees in the rest room, carts in cart stands. When a number goes down, idle ones leave first, busy ones when they finish. Forklifts and robots cannot exceed their parking slots, carts cannot exceed the cart stand slots (HTTP 409 with the reason). Start values: <code>data/fleet.json</code> (W1 24 forklifts / 6 robots / 50 employees, W2 6 / 0 / 14, W3 9 / 6 / 24). Permanent names: <code>data/identities.json</code> &rarr; <code>overrides</code>.</p>

`,si:`

<table><tr><th><span>\u0D9A\u0DC0\u0DD4\u0DAF</span></th><th><span>\u0D9A\u0DDA\u0DAD\u0DBA / \u0DB1\u0DB8</span></th><th><span>\u0DC3\u0DA7\u0DC4\u0DB1\u0DCA</span></th></tr>
<tr><td><span>\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF</span></td><td><code>EMP-001</code> ... / <span>\u0DB4\u0DD4\u0DAF\u0DCA\u0D9C\u0DBD \u0DB1\u0DB8</span></td><td><span>Tooltip: \u0DB1\u0DB8, \u0DC3\u0DDA\u0DC0\u0D9A \u0D85\u0D82\u0D9A\u0DBA, role, shift, cart, \u0D9A\u0DCF\u0DBB\u0DCA\u0DBA\u0DBA. \u0DC0\u0DD0\u0DA9\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7 rest room \u0D91\u0D9A\u0DDA \u0DC3\u0DD2\u0DA7\u0DD3.</span></td></tr>
<tr><td>Forklift</td><td><code>FL-01</code> ... / Forklift 01</td><td><span>\u0DC0\u0DD0\u0DA9\u0D9A\u0DCA \u0D91\u0DB1 \u0DAD\u0DD9\u0D9A\u0DCA \u0D91\u0DC4\u0DD2 slot \u0D91\u0D9A\u0DDA \u0DB1\u0DAD\u0DBB \u0D9A\u0DBB \u0D87\u0DAD. \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DD9\u0D9A\u0DCA (\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DCA) \u0D91\u0DC4\u0DD2 \u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DDA.</span></td></tr>
<tr><td>Robot (AGV)</td><td><code>RB-01</code> ... / Robot 01</td><td><span>\u0D9A\u0DD4\u0DA9\u0DCF\u0DB8 \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA \u0D9C\u0DB1\u0DD3. Tooltip: \u0DB6\u0DD0\u0DA7\u0DBB\u0DD2\u0DBA, state, mode, model.</span></td></tr>
<tr><td>Hand cart</td><td><code>CT-01</code> ... / Cart 01</td><td><span>Vehicle \u0D91\u0D9A\u0D9A\u0DCA \u0DB1\u0DDC\u0DC0\u0DDA. \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DCA \u0DAD\u0DBD\u0DCA\u0DBD\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2. Cart stands \u0DC0\u0DBD \u0D9C\u0DB6\u0DA9\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr></table>
<h3><span>Forklift \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DB1\u0DCA</span></h3>
<svg class="dg" viewBox="0 0 900 170" role="img" aria-label="Forklift driver">
<rect class="am" x="0" y="20" width="130" height="86" rx="6"/><text class="b mid" x="65" y="46">1</text><text class="sm mid" x="65" y="68" data-en="Order needs a" data-si="\u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DA7"></text><text class="sm mid" x="65" y="84" data-en="forklift" data-si="forklift \u0D91\u0D9A\u0D9A\u0DCA \u0D95\u0DB1"></text>
<rect class="gg" x="154" y="20" width="130" height="86" rx="6"/><text class="b mid" x="219" y="46">2</text><text class="sm mid" x="219" y="68" data-en="Nearest free employee" data-si="\u0DC5\u0D9F\u0DB8 \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF"></text><text class="sm mid" x="219" y="84" data-en="leaves the rest room" data-si="rest room \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DD2\u0DA7\u0DC0\u0DDA"></text>
<rect class="gg" x="308" y="20" width="130" height="86" rx="6"/><text class="b mid" x="373" y="46">3</text><text class="sm mid" x="373" y="68" data-en="Walks to the" data-si="forklift \u0D91\u0D9A\u0DDA"></text><text class="sm mid" x="373" y="84" data-en="parking slot" data-si="parking slot \u0D91\u0D9A\u0DA7 \u0D87\u0DC0\u0DD2\u0DAF\u0DBA\u0DD2"></text>
<rect class="bb" x="462" y="20" width="130" height="86" rx="6"/><text class="b mid" x="527" y="46">4</text><text class="sm mid" x="527" y="68" data-en="Gets on: drawn as" data-si="\u0DB1\u0D9C\u0DD3: forklift \u0D91\u0D9A"></text><text class="sm mid" x="527" y="84" data-en="the forklift + name" data-si="\u0DBD\u0DD9\u0DC3 + \u0DB1\u0DB8 \u0D87\u0DB3\u0DDA"></text>
<rect class="bb" x="616" y="20" width="130" height="86" rx="6"/><text class="b mid" x="681" y="46">5</text><text class="sm mid" x="681" y="68" data-en="Drives, picks," data-si="\u0DBB\u0DD2\u0DBA \u0DB4\u0DAF\u0DC0\u0DBA\u0DD2, pick \u0D9A\u0DBB\u0DBA\u0DD2,"></text><text class="sm mid" x="681" y="84" data-en="delivers" data-si="\u0DB6\u0DCF\u0DBB \u0DAF\u0DD9\u0DBA\u0DD2"></text>
<rect class="gg" x="770" y="20" width="130" height="86" rx="6"/><text class="b mid" x="835" y="46">6</text><text class="sm mid" x="835" y="68" data-en="Parks; driver walks" data-si="\u0DB1\u0DC0\u0DAD\u0DCA\u0DC0\u0DBA\u0DD2; \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DCF"></text><text class="sm mid" x="835" y="84" data-en="back to rest room" data-si="rest room \u0D91\u0D9A\u0DA7 \u0DBA\u0DBA\u0DD2"></text>
<path class="ar" d="M130 63H152"/><path class="ar" d="M284 63H306"/><path class="ar" d="M438 63H460"/><path class="ar" d="M592 63H614"/><path class="ar" d="M746 63H768"/>
<text class="sm" x="0" y="140" data-en="If nobody is free in the rest room, the forklift does not take the order." data-si="rest room \u0D91\u0D9A\u0DDA \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD9\u0D9A\u0DCA \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA forklift \u0D91\u0D9A \u0D87\u0DAB\u0DC0\u0DD4\u0DB8 \u0DB1\u0DDC\u0D9C\u0DB1\u0DD3."></text>
</svg>

<p>Forklift \u0D91\u0D9A\u0D9A\u0DA7 \u0DC3\u0DCA\u0DAE\u0DD2\u0DBB \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DD9\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD. \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0D9A\u0DCA \u0DBD\u0DD0\u0DB6\u0DD4\u0DAB\u0DCF\u0DB8, \u0D87\u0DC0\u0DD2\u0DAF\u0DD3\u0DB8 \u0D9A\u0DD9\u0DA7\u0DD2\u0DB8 \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF rest room \u0D91\u0D9A\u0DD9\u0DB1\u0DCA forklift \u0D91\u0D9A\u0DDA parking slot \u0D91\u0D9A\u0DA7 \u0D87\u0DC0\u0DD2\u0DAD\u0DCA \u0D91\u0DBA \u0DB4\u0DAF\u0DC0\u0DBA\u0DD2; \u0D92 \u0DB8\u0DDC\u0DC4\u0DDC\u0DAD\u0DDA \u0DC3\u0DD2\u0DA7 \u0D94\u0DC4\u0DD4 <b>forklift \u0D91\u0D9A \u0DBD\u0DD9\u0DC3\u0DB8</b> \u0D87\u0DB3\u0DD9\u0DBA\u0DD2, \u0DB1\u0DB8 \u0D91\u0DBA\u0DA7 \u0DBA\u0DA7\u0DD2\u0DB1\u0DCA \u0DB4\u0DD9\u0DB1\u0DDA. \u0DC0\u0DD0\u0DA9\u0DD9\u0DB1\u0DCA \u0DB4\u0DC3\u0DD4 forklift \u0D91\u0D9A \u0DB1\u0DC0\u0DAD\u0DCA\u0DC0\u0DBA\u0DD2, \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DCF rest room \u0D91\u0D9A\u0DA7 \u0D86\u0DB4\u0DC3\u0DD4 \u0D87\u0DC0\u0DD2\u0DAF\u0DBA\u0DD2 (\u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA \u0D8A\u0DC5\u0D9F \u0D87\u0DAB\u0DC0\u0DD4\u0DB8 \u0D9C\u0DB1\u0DD3). \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD9\u0D9A\u0DCA \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA forklift \u0D91\u0D9A \u0DC0\u0DD0\u0DA9 \u0D9C\u0DB1\u0DCA\u0DB1\u0DDA \u0DB1\u0DD0\u0DAD.</p>
<h3><span>\u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DB1 \u0DC0\u0DD2\u0DA7 \u0D9C\u0DAB\u0DB1\u0DCA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8</span></h3>
<pre data-lang="http"><code>GET  /api/fleet?warehouse=W1      // counts, capacity, every entity with code and name
POST /api/fleet {"warehouse":"W1","employees":45,"forklifts":20,"robots":6,"carts":16}
POST /api/identity {"code":"EMP-003","name":"Ayesha Khan"}</code></pre>

<p>\u0D85\u0DBD\u0DD4\u0DAD\u0DCA forklifts \u0DC3\u0DC4 robots \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA parking slots \u0DC0\u0DBD, \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA rest room \u0D91\u0D9A\u0DDA, carts cart stands \u0DC0\u0DBD \u0DB4\u0DD9\u0DB1\u0DDA. \u0D9C\u0DAB\u0DB1 \u0D85\u0DA9\u0DD4 \u0DC0\u0DB1 \u0DC0\u0DD2\u0DA7 \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0D92\u0DC0\u0DCF \u0DB8\u0DD4\u0DBD\u0DD2\u0DB1\u0DCA \u0DB4\u0DD2\u0DA7\u0DC0\u0DD9\u0DBA\u0DD2, \u0D9A\u0DCF\u0DBB\u0DCA\u0DBA\u0DB6\u0DC4\u0DD4\u0DBD \u0D92\u0DC0\u0DCF \u0DC0\u0DD0\u0DA9 \u0D89\u0DC0\u0DBB \u0DC0\u0DD6 \u0DB4\u0DC3\u0DD4. Forklifts/robots parking slots \u0D89\u0D9A\u0DCA\u0DB8\u0DC0\u0DD2\u0DBA \u0DB1\u0DDC\u0DC4\u0DD0\u0D9A; carts cart stand slots \u0D89\u0D9A\u0DCA\u0DB8\u0DC0\u0DD2\u0DBA \u0DB1\u0DDC\u0DC4\u0DD0\u0D9A (\u0DC4\u0DDA\u0DAD\u0DD4\u0DC0 \u0DC3\u0DB8\u0D9F HTTP 409). \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0D9A \u0D85\u0D9C\u0DBA\u0DB1\u0DCA: <code>data/fleet.json</code> (W1 forklifts 24 / robots 6 / \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA 50, W2 6 / 0 / 14, W3 9 / 6 / 24). \u0DC3\u0DCA\u0DAE\u0DD2\u0DBB \u0DB1\u0DB8\u0DCA: <code>data/identities.json</code> &rarr; <code>overrides</code>.</p>
`}},flow:{id:"flow",cat:"features",title:{en:"Rest room, picking and packing",si:"Rest room, picking \u0DC3\u0DC4 packing"},html:{en:`

<svg class="dg" viewBox="0 0 900 360" role="img" aria-label="Order lifecycle">
<rect class="gg" x="10" y="30" width="150" height="66" rx="6"/><text class="b mid" x="85" y="58">Rest room</text><text class="sm mid" x="85" y="78" data-en="employee waits" data-si="\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF \u0DB6\u0DBD\u0DCF \u0DC3\u0DD2\u0DA7\u0DD3"></text>
<rect class="bx" x="190" y="30" width="150" height="66" rx="6"/><text class="b mid" x="265" y="58">Cart stand</text><text class="sm mid" x="265" y="78" data-en="takes the nearest cart" data-si="\u0DC5\u0D9F\u0DB8 cart \u0D91\u0D9A \u0D9C\u0DB1\u0DD3"></text>
<rect class="am" x="370" y="30" width="150" height="66" rx="6"/><text class="b mid" x="445" y="58">Bay (pick)</text><text class="sm mid" x="445" y="78" data-en="picks 3 s, stock goes down" data-si="\u0DAD\u0DAD\u0DCA.3\u0D9A\u0DCA pick, \u0DAD\u0DDC\u0D9C\u0DBA \u0D85\u0DA9\u0DD4 \u0DC0\u0DDA"></text>
<rect class="bb" x="550" y="30" width="150" height="66" rx="6"/><text class="b mid" x="625" y="58">Packing station</text><text class="sm mid" x="625" y="78" data-en="a packer packs 3.5 s" data-si="packer \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DCA pack \u0D9A\u0DBB\u0DBA\u0DD2"></text>
<rect class="rd" x="730" y="30" width="160" height="66" rx="6"/><text class="b mid" x="810" y="58">OUT gate</text><text class="sm mid" x="810" y="78" data-en="drops 2 s, counters +" data-si="\u0DAF\u0DB8\u0DBA\u0DD2, counters +"></text>
<path class="ar" d="M160 63H188"/><path class="ar" d="M340 63H368"/><path class="ar" d="M520 63H548"/><path class="ar" d="M700 63H728"/>
<text class="sm mid" x="175" y="124">assigned</text><text class="sm mid" x="355" y="124">picking</text><text class="sm mid" x="535" y="124">delivering</text><text class="sm mid" x="715" y="124">packing / dispatching</text>
<text class="sm" x="10" y="150">pending</text><text class="sm" x="800" y="150">done</text>
<path class="ln" d="M10 134H890"/>
<rect class="bx" x="190" y="214" width="150" height="66" rx="6"/><text class="b mid" x="265" y="242" data-en="Nearest free slot" data-si="\u0DC5\u0D9F\u0DB8 \u0DC4\u0DD2\u0DC3\u0DCA slot \u0D91\u0D9A"></text><text class="sm mid" x="265" y="262" data-en="cart is left here" data-si="cart \u0D91\u0D9A \u0DB8\u0DD9\u0DC4\u0DD2 \u0DAD\u0DB6\u0DBA\u0DD2"></text>
<rect class="gg" x="10" y="214" width="150" height="66" rx="6"/><text class="b mid" x="85" y="242">Rest room</text><text class="sm mid" x="85" y="262" data-en="employee walks back" data-si="\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF \u0D86\u0DB4\u0DC3\u0DD4 \u0DBA\u0DBA\u0DD2"></text>
<path class="ar ds" d="M810 98V190H342"/><text class="sm" x="560" y="184" data-en="cart: to the nearest free slot of any stand" data-si="cart: \u0D95\u0DB1\u0DD1\u0DB8 stand \u0D91\u0D9A\u0D9A \u0DC5\u0D9F\u0DB8 \u0DC4\u0DD2\u0DC3\u0DCA slot \u0D91\u0D9A\u0DA7"></text>
<path class="ar ds" d="M190 247H162"/>
<text class="sm" x="10" y="318" data-en="Forklifts and robots pick too and hand the item over at the packing station; a forklift's driver comes from the rest room first (next diagram)." data-si="Forklifts \u0DC3\u0DC4 robots \u0DAF pick \u0D9A\u0DBB packing station \u0D91\u0D9A\u0DDA\u0DAF\u0DD3 \u0DB6\u0DCF\u0DBB \u0DAF\u0DD9\u0DBA\u0DD2; forklift \u0D91\u0D9A\u0D9A \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DCF \u0DB8\u0DD4\u0DBD\u0DD2\u0DB1\u0DCA rest room \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DDA (\u0D8A\u0DC5\u0D9F \u0DBB\u0DD6\u0DB4\u0DBA)."></text>
</svg>
<ol><li><b>Order arrives</b> (automatic, or <code>POST /api/picks</code>). The oldest order whose bay is free is assigned: a small shelf order goes to an employee on foot (with a cart up to 12 units, without up to 5), the smallest orders to a robot, the rest to a forklift.</li><li><b>An employee</b> leaves the <b>rest room</b>, takes a cart from the stand that gives the shortest trip, pushes it to the bay and picks (stock goes down).</li><li>The item goes to a <b>packing station</b> (a table near the OUT gates, on its own short road). The picker hands over and is free.</li><li>Another employee from the rest room <b>packs</b> it and takes it to the nearest <b>open</b> OUT gate.</li><li>The cart is walked to the <b>nearest free slot</b> of any cart stand (slots are reserved so two carts never share one). The employee walks back to the rest room.</li></ol>

<div class="note"><span>Rules are data: <code>data/rules.json</code> &rarr; <code>picking</code> (<code>dwellMs</code> 3000, <code>dropMs</code> 2000, <code>packing.packMs</code> 3500, <code>workers.maxQty</code> 5, <code>workers.maxQtyWithCart</code> 12, <code>robots.maxQty</code> 3, <code>reachableWithinM</code> 3.2, <code>autoPicks</code>). Read them with <code>GET /api/rules</code>.</span></div>
<h3><span>Rest room details</span></h3>
<table><tr><th><span>Warehouse</span></th><th><span>Where</span></th><th><span>Size / area</span></th><th><span>Seat spots / capacity</span></th></tr>
<tr><td>W1</td><td><span>east part</span></td><td>12 x 8 m / 96 m&sup2;</td><td>28 / 112</td></tr>
<tr><td>W2</td><td><span>east part</span></td><td>6 x 8 m / 48 m&sup2;</td><td>12 / 48</td></tr>
<tr><td>W3</td><td><span>north-east part</span></td><td>6 x 8 m / 48 m&sup2;</td><td>12 / 48</td></tr></table>
<p>Capacity = seat spots x 4 employees. The same data (position, bounds, size, area, door, road, packing stations) is in <code>warehouses.json</code> &rarr; <code>restRooms</code>, <code>data/rest-rooms.json</code>, <code>GET /api/restrooms?warehouse=W1</code>, the map tooltip (hover the room) and the admin console.</p>

`,si:`

<svg class="dg" viewBox="0 0 900 360" role="img" aria-label="Order lifecycle">
<rect class="gg" x="10" y="30" width="150" height="66" rx="6"/><text class="b mid" x="85" y="58">Rest room</text><text class="sm mid" x="85" y="78" data-en="employee waits" data-si="\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF \u0DB6\u0DBD\u0DCF \u0DC3\u0DD2\u0DA7\u0DD3"></text>
<rect class="bx" x="190" y="30" width="150" height="66" rx="6"/><text class="b mid" x="265" y="58">Cart stand</text><text class="sm mid" x="265" y="78" data-en="takes the nearest cart" data-si="\u0DC5\u0D9F\u0DB8 cart \u0D91\u0D9A \u0D9C\u0DB1\u0DD3"></text>
<rect class="am" x="370" y="30" width="150" height="66" rx="6"/><text class="b mid" x="445" y="58">Bay (pick)</text><text class="sm mid" x="445" y="78" data-en="picks 3 s, stock goes down" data-si="\u0DAD\u0DAD\u0DCA.3\u0D9A\u0DCA pick, \u0DAD\u0DDC\u0D9C\u0DBA \u0D85\u0DA9\u0DD4 \u0DC0\u0DDA"></text>
<rect class="bb" x="550" y="30" width="150" height="66" rx="6"/><text class="b mid" x="625" y="58">Packing station</text><text class="sm mid" x="625" y="78" data-en="a packer packs 3.5 s" data-si="packer \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DCA pack \u0D9A\u0DBB\u0DBA\u0DD2"></text>
<rect class="rd" x="730" y="30" width="160" height="66" rx="6"/><text class="b mid" x="810" y="58">OUT gate</text><text class="sm mid" x="810" y="78" data-en="drops 2 s, counters +" data-si="\u0DAF\u0DB8\u0DBA\u0DD2, counters +"></text>
<path class="ar" d="M160 63H188"/><path class="ar" d="M340 63H368"/><path class="ar" d="M520 63H548"/><path class="ar" d="M700 63H728"/>
<text class="sm mid" x="175" y="124">assigned</text><text class="sm mid" x="355" y="124">picking</text><text class="sm mid" x="535" y="124">delivering</text><text class="sm mid" x="715" y="124">packing / dispatching</text>
<text class="sm" x="10" y="150">pending</text><text class="sm" x="800" y="150">done</text>
<path class="ln" d="M10 134H890"/>
<rect class="bx" x="190" y="214" width="150" height="66" rx="6"/><text class="b mid" x="265" y="242" data-en="Nearest free slot" data-si="\u0DC5\u0D9F\u0DB8 \u0DC4\u0DD2\u0DC3\u0DCA slot \u0D91\u0D9A"></text><text class="sm mid" x="265" y="262" data-en="cart is left here" data-si="cart \u0D91\u0D9A \u0DB8\u0DD9\u0DC4\u0DD2 \u0DAD\u0DB6\u0DBA\u0DD2"></text>
<rect class="gg" x="10" y="214" width="150" height="66" rx="6"/><text class="b mid" x="85" y="242">Rest room</text><text class="sm mid" x="85" y="262" data-en="employee walks back" data-si="\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF \u0D86\u0DB4\u0DC3\u0DD4 \u0DBA\u0DBA\u0DD2"></text>
<path class="ar ds" d="M810 98V190H342"/><text class="sm" x="560" y="184" data-en="cart: to the nearest free slot of any stand" data-si="cart: \u0D95\u0DB1\u0DD1\u0DB8 stand \u0D91\u0D9A\u0D9A \u0DC5\u0D9F\u0DB8 \u0DC4\u0DD2\u0DC3\u0DCA slot \u0D91\u0D9A\u0DA7"></text>
<path class="ar ds" d="M190 247H162"/>
<text class="sm" x="10" y="318" data-en="Forklifts and robots pick too and hand the item over at the packing station; a forklift's driver comes from the rest room first (next diagram)." data-si="Forklifts \u0DC3\u0DC4 robots \u0DAF pick \u0D9A\u0DBB packing station \u0D91\u0D9A\u0DDA\u0DAF\u0DD3 \u0DB6\u0DCF\u0DBB \u0DAF\u0DD9\u0DBA\u0DD2; forklift \u0D91\u0D9A\u0D9A \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DCF \u0DB8\u0DD4\u0DBD\u0DD2\u0DB1\u0DCA rest room \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DDA (\u0D8A\u0DC5\u0D9F \u0DBB\u0DD6\u0DB4\u0DBA)."></text>
</svg>

<ol><li><b>\u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0D9A\u0DCA \u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DDA</b> (\u0DC3\u0DCA\u0DC0\u0DBA\u0D82\u0D9A\u0DCA\u200D\u0DBB\u0DD3\u0DBA\u0DC0, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA <code>POST /api/picks</code>). Bay \u0D91\u0D9A \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DB4\u0DBB\u0DAB\u0DAD\u0DB8 \u0D87\u0DAB\u0DC0\u0DD4\u0DB8 \u0DB4\u0DC0\u0DBB\u0DBA\u0DD2: \u0D9A\u0DD4\u0DA9\u0DCF shelf \u0D87\u0DAB\u0DC0\u0DD4\u0DB8 \u0DB4\u0DBA\u0DD2\u0DB1\u0DCA \u0DBA\u0DB1 \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4\u0DA7 (cart \u0DC3\u0DB8\u0D9F \u0D92\u0D9A\u0D9A 12 \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF, \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0 5 \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF), \u0D9A\u0DD4\u0DA9\u0DCF\u0DB8 \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA robot \u0D91\u0D9A\u0D9A\u0DA7, \u0D89\u0DAD\u0DD2\u0DBB\u0DD2\u0DBA forklift \u0D91\u0D9A\u0D9A\u0DA7.</li><li><b>\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF</b> <b>rest room</b> \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DD2\u0DA7\u0DAD\u0DCA \u0DC0\u0DD3, \u0D9A\u0DD9\u0DA7\u0DD2\u0DB8 \u0D9C\u0DB8\u0DB1 \u0DBD\u0DD0\u0DB6\u0DD9\u0DB1 stand \u0D91\u0D9A\u0DD9\u0DB1\u0DCA cart \u0D91\u0D9A\u0D9A\u0DCA \u0D9C\u0DD9\u0DB1, bay \u0D91\u0D9A\u0DA7 \u0DAD\u0DBD\u0DCA\u0DBD\u0DD4 \u0D9A\u0DBB pick \u0D9A\u0DBB\u0DBA\u0DD2 (\u0DAD\u0DDC\u0D9C\u0DBA \u0D85\u0DA9\u0DD4 \u0DC0\u0DDA).</li><li>Item \u0D91\u0D9A <b>packing station</b> \u0D91\u0D9A\u0D9A\u0DA7 (OUT gates \u0DC5\u0D9F, \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA\u0DB8 \u0D9A\u0DD9\u0DA7\u0DD2 \u0DB4\u0DCF\u0DBB\u0D9A\u0DCA \u0D87\u0DAD\u0DD2 \u0DB8\u0DDA\u0DC3\u0DBA\u0D9A\u0DCA) \u0DBA\u0DBA\u0DD2. Pick \u0D9A\u0DC5 \u0DAD\u0DD0\u0DB1\u0DD0\u0DAD\u0DCA\u0DAD\u0DCF \u0DB6\u0DCF\u0DBB \u0DAF\u0DD3 \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DC0\u0DDA.</li><li>Rest room \u0D91\u0D9A\u0DDA \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DCA \u0D91\u0DBA <b>pack</b> \u0D9A\u0DBB \u0DC5\u0D9F\u0DB8 <b>\u0DC0\u0DD2\u0DC0\u0DD8\u0DAD</b> OUT gate \u0D91\u0D9A\u0DA7 \u0D9C\u0DD9\u0DB1 \u0DBA\u0DBA\u0DD2.</li><li>Cart \u0D91\u0D9A \u0D95\u0DB1\u0DD1\u0DB8 cart stand \u0D91\u0D9A\u0D9A <b>\u0DC5\u0D9F\u0DB8 \u0DC4\u0DD2\u0DC3\u0DCA slot \u0D91\u0D9A\u0DA7</b> \u0D9C\u0DD9\u0DB1 \u0DBA\u0DBA\u0DD2 (slot \u0DC0\u0DD9\u0DB1\u0DCA \u0D9A\u0DBB\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF carts \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA \u0D91\u0D9A\u0DB8 slot \u0D91\u0D9A \u0DB1\u0DDC\u0D9C\u0DB1\u0DD3). \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF rest room \u0D91\u0D9A\u0DA7 \u0D86\u0DB4\u0DC3\u0DD4 \u0DBA\u0DBA\u0DD2.</li></ol>
<div class="note"><span>\u0DB1\u0DD3\u0DAD\u0DD2 \u0DAF\u0DAD\u0DCA\u0DAD \u0DC0\u0DDA: <code>data/rules.json</code> &rarr; <code>picking</code> (<code>dwellMs</code> 3000, <code>dropMs</code> 2000, <code>packing.packMs</code> 3500, <code>workers.maxQty</code> 5, <code>workers.maxQtyWithCart</code> 12, <code>robots.maxQty</code> 3, <code>reachableWithinM</code> 3.2, <code>autoPicks</code>). <code>GET /api/rules</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0D9A\u0DD2\u0DBA\u0DC0\u0DB1\u0DCA\u0DB1.</span></div>
<h3><span>Rest room \u0DC0\u0DD2\u0DC3\u0DCA\u0DAD\u0DBB</span></h3>
<table><tr><th><span>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0</span></th><th><span>\u0D9A\u0DDC\u0DC4\u0DDA\u0DAF</span></th><th><span>\u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA / \u0DC0\u0DBB\u0DCA\u0D9C\u0DB5\u0DBD\u0DBA</span></th><th><span>Seat spots / \u0DB0\u0DCF\u0DBB\u0DD2\u0DAD\u0DCF\u0DC0</span></th></tr>
<tr><td>W1</td><td><span>\u0DB1\u0DD0\u0D9C\u0DD9\u0DB1\u0DC4\u0DD2\u0DBB \u0D9A\u0DDC\u0DA7\u0DC3</span></td><td>12 x 8 m / 96 m&sup2;</td><td>28 / 112</td></tr>
<tr><td>W2</td><td><span>\u0DB1\u0DD0\u0D9C\u0DD9\u0DB1\u0DC4\u0DD2\u0DBB \u0D9A\u0DDC\u0DA7\u0DC3</span></td><td>6 x 8 m / 48 m&sup2;</td><td>12 / 48</td></tr>
<tr><td>W3</td><td><span>\u0D8A\u0DC3\u0DCF\u0DB1 \u0D9A\u0DDC\u0DA7\u0DC3</span></td><td>6 x 8 m / 48 m&sup2;</td><td>12 / 48</td></tr></table>

<p>\u0DB0\u0DCF\u0DBB\u0DD2\u0DAD\u0DCF\u0DC0 = seat spots x \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA 4. \u0D91\u0DB8 \u0DAF\u0DAD\u0DCA\u0DAD\u0DB8 (\u0DC3\u0DCA\u0DAE\u0DCF\u0DB1\u0DBA, bounds, \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA, \u0DC0\u0DBB\u0DCA\u0D9C\u0DB5\u0DBD\u0DBA, \u0DAF\u0DDC\u0DBB, \u0DB4\u0DCF\u0DBB, packing stations) <code>warehouses.json</code> &rarr; <code>restRooms</code>, <code>data/rest-rooms.json</code>, <code>GET /api/restrooms?warehouse=W1</code>, \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA tooltip (\u0D9A\u0DCF\u0DB8\u0DBB\u0DBA \u0DB8\u0DAD mouse \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1) \u0DC3\u0DC4 admin console \u0DC4\u0DD2 \u0D87\u0DAD.</p>
`}},parking:{id:"parking",cat:"features",title:{en:"Parking and cart stands",si:"Parking \u0DC3\u0DC4 cart stands"},html:{en:`

<p><b>Parking:</b> forklift parking and (where robots exist) robot parking are slots on a spur road off an aisle. Forklifts and robots start inside a slot of their own kind, leave only when the spur point in front is free, and come back to a free slot when idle (<code>warehouses[].parking[]</code>, rules in <code>rules.json</code> &rarr; <code>parking</code>). <b>Cart stands</b> are small stores where carts stand one after the other (<code>warehouses[].cartStands[]</code>: W1 6 stands / 24 carts, W2 2 / 8, W3 3 / 12); one stand is next to the rest room.</p>

`,si:`


<p><b>Parking:</b> forklift parking \u0DC3\u0DC4 (robots \u0DC3\u0DD2\u0DA7\u0DD2\u0DB1 \u0DAD\u0DD0\u0DB1) robot parking \u0DBA\u0DB1\u0DD4 aisle \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0D89\u0DC0\u0DAD\u0DCA \u0DC0\u0DB1 spur \u0DB4\u0DCF\u0DBB\u0D9A\u0DCA \u0DB8\u0DAD \u0D87\u0DAD\u0DD2 slots \u0DC0\u0DDA. Forklifts \u0DC3\u0DC4 robots \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA \u0DC0\u0DBB\u0DCA\u0D9C\u0DBA\u0DDA slot \u0D91\u0D9A\u0D9A \u0D86\u0DBB\u0DB8\u0DCA\u0DB7 \u0D9A\u0DBB, \u0D89\u0DAF\u0DD2\u0DBB\u0DD2\u0DB4\u0DD2\u0DA7 spur \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA\u0DBA \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DB4\u0DD2\u0DA7\u0DAD\u0DCA \u0DC0\u0DD3, \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DC0\u0DD6 \u0DC0\u0DD2\u0DA7 \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA slot \u0D91\u0D9A\u0D9A\u0DA7 \u0D86\u0DB4\u0DC3\u0DD4 \u0D91\u0DBA\u0DD2 (<code>warehouses[].parking[]</code>, \u0DB1\u0DD3\u0DAD\u0DD2 <code>rules.json</code> &rarr; <code>parking</code>). <b>Cart stands</b> \u0DBA\u0DB1\u0DD4 carts \u0D91\u0D9A\u0DD2\u0DB1\u0DCA \u0D91\u0D9A \u0DB4\u0DD2\u0DC5\u0DD2\u0DC0\u0DD9\u0DBD\u0DA7 \u0DAD\u0DB6\u0DB1 \u0D9A\u0DD4\u0DA9\u0DCF \u0D9C\u0DB6\u0DA9\u0DCF \u0DC0\u0DDA (<code>warehouses[].cartStands[]</code>: W1 stands 6 / carts 24, W2 2 / 8, W3 3 / 12); \u0D91\u0D9A stand \u0D91\u0D9A\u0D9A\u0DCA rest room \u0D91\u0D9A \u0D85\u0DC3\u0DBD \u0D87\u0DAD.</p>
`}},stock:{id:"stock",cat:"features",title:{en:"Stock colours and tooltips",si:"\u0DAD\u0DDC\u0D9C \u0DC0\u0DBB\u0DCA\u0DAB \u0DC3\u0DC4 tooltips"},html:{en:`

<table><tr><th><span>Level</span></th><th><span>Meaning</span></th></tr>
<tr><td><span class="dot" style="background:#3f6bb5"></span>Full</td><td><span>75% or more of capacity</span></td></tr>
<tr><td><span class="dot" style="background:#9db4d6"></span>Half</td><td><span>35% to 75%</span></td></tr>
<tr><td><span class="dot" style="background:#e8b14c"></span>Low</td><td><span>under 35%</span></td></tr>
<tr><td><span class="dot" style="background:#e58aa0"></span>1-2 items</td><td><span>hatched</span></td></tr>
<tr><td><span class="dot" style="background:#fff"></span>Empty</td><td><span>white with a dashed outline; the unfilled part of a bay is the dashed outline</span></td></tr></table>
<p><b>Bay tooltip:</b> items in stock / capacity, empty space, the 4 x 2 bin grid (each bin coloured), the 4 shelves, items, and movements: sold, returned, adjusted. <b>Gate tooltip:</b> trucks, pallets, queue, status, closed reason. <b>Employee / forklift / robot / cart tooltips:</b> name and code, task (item, quantity, location, step) or "Load: Empty". Tooltips have no shadow; replace them with <code>tooltip(info, html)</code>.</p>

`,si:`

<table><tr><th><span>\u0DB8\u0DA7\u0DCA\u0DA7\u0DB8</span></th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><span class="dot" style="background:#3f6bb5"></span>Full</td><td><span>\u0DB0\u0DCF\u0DBB\u0DD2\u0DAD\u0DCF\u0DC0\u0DD9\u0DB1\u0DCA 75% \u0DC4\u0DDD \u0DC0\u0DD0\u0DA9\u0DD2</span></td></tr>
<tr><td><span class="dot" style="background:#9db4d6"></span>Half</td><td><span>35% \u0DC3\u0DD2\u0DA7 75% \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF</span></td></tr>
<tr><td><span class="dot" style="background:#e8b14c"></span>Low</td><td><span>35% \u0DA7 \u0D85\u0DA9\u0DD4</span></td></tr>
<tr><td><span class="dot" style="background:#e58aa0"></span>1-2 items</td><td><span>hatch \u0DBB\u0DA7\u0DCF\u0DC0</span></td></tr>
<tr><td><span class="dot" style="background:#fff"></span>Empty</td><td><span>\u0DC3\u0DD4\u0DAF\u0DD4, dashed outline \u0DC3\u0DC4\u0DD2\u0DAD; bay \u0D91\u0D9A\u0DDA \u0DC4\u0DD2\u0DC3\u0DCA \u0D9A\u0DDC\u0DA7\u0DC3 dashed outline \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DD9\u0DB1\u0DDA</span></td></tr></table>

<p><b>Bay tooltip:</b> \u0DAD\u0DDC\u0D9C\u0DBA\u0DDA \u0D87\u0DAD\u0DD2 items / \u0DB0\u0DCF\u0DBB\u0DD2\u0DAD\u0DCF\u0DC0, \u0DC4\u0DD2\u0DC3\u0DCA \u0D89\u0DA9, 4 x 2 bin grid (\u0DC4\u0DD0\u0DB8 bin \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 \u0DB4\u0DCF\u0DA7), shelves 4, items, \u0DC3\u0DC4 \u0DA0\u0DBD\u0DB1: \u0DC0\u0DD2\u0D9A\u0DD4\u0DAB\u0DD4\u0DB8\u0DCA, \u0D86\u0DB4\u0DC3\u0DD4 \u0DBD\u0DD0\u0DB6\u0DD4\u0DAB\u0DD4, \u0D9C\u0DD0\u0DBD\u0DB4\u0DD4\u0DB8\u0DCA. <b>Gate tooltip:</b> trucks, pallets, queue, \u0DAD\u0DAD\u0DCA\u0DAD\u0DCA\u0DC0\u0DBA, \u0DC0\u0DD0\u0DC3\u0DD3\u0DB8\u0DDA \u0DC4\u0DDA\u0DAD\u0DD4\u0DC0. <b>\u0DC3\u0DDA\u0DC0\u0D9A / forklift / robot / cart tooltips:</b> \u0DB1\u0DB8 \u0DC3\u0DC4 \u0D9A\u0DDA\u0DAD\u0DBA, \u0D9A\u0DCF\u0DBB\u0DCA\u0DBA\u0DBA (item, \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA, \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1\u0DBA, \u0DB4\u0DD2\u0DBA\u0DC0\u0DBB) \u0DC4\u0DDD "Load: Empty". Tooltips \u0DC0\u0DBD shadow \u0DB1\u0DD0\u0DAD; <code>tooltip(info, html)</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A.</p>
`}},ui:{id:"ui",cat:"features",title:{en:"Map controls and themes",si:"\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA \u0DB4\u0DCF\u0DBD\u0DB1 \u0DC3\u0DC4 themes"},html:{en:`

<ul><li><b>Header:</b> title, a warehouse menu (name, floor, size, code; arrow keys, Enter, Esc), the floor chip, three pills <b>Employees / Forklifts and robots / Alerts</b> and, under them, a red dot with <b>Live</b> (grey <b>Offline</b> when disconnected).</li><li><b>Pills are drop-down lists:</b> click one to see people, vehicles or alerts with code, name and status; click a row to fly to it. The list updates live.</li><li><b>Legend:</b> collapsible card with a Rack design / Stock level switch and the sections Gates, Roads, Places and Live.</li><li><b>Bottom left:</b> scale bar and the layer buttons (roads, colour mode, live picks). <b>Bottom right:</b> zoom in/out, the moon/sun theme button and fit-to-screen.</li><li><b>Style:</b> 1 px borders, 4 px radius, no box shadows, Google Sans, Hugeicons. Dark mode: <code>theme:'dark'</code>, <code>?theme=dark</code>, <code>map.setTheme('dark')</code> or the button.</li></ul>

<h3><span>Icons: the browser tab icon and the icons on the map</span></h3>
<p><b>Browser tab icon (favicon).</b> Every page of the package has one: the documentation, the designer, the map and the admin console show the blue warehouse icon in the tab, the bookmarks and the history. The master file is a small SVG, <code>src/favicon.svg</code> (sharp at every size). For browsers and web views that do not show SVG tab icons there are real image files made from the same shapes: <code>src/favicon.ico</code> (16, 32 and 48 px), <code>src/favicon-32.png</code>, <code>src/favicon-192.png</code> and <code>src/apple-touch-icon.png</code> (180 px, iPhone home screen). The server answers <code>/favicon.ico</code>, <code>/favicon.svg</code> and <code>/apple-touch-icon.png</code> too, so browsers never log a 404. If you change the shapes or colours, run <code>node scripts/make-icons.js</code> (no dependencies) to draw the image files again. The documentation also has <code>docs/site.webmanifest</code>, so it can be installed as an app from the browser menu, with the same icon and a blue address bar on phones (<code>theme-color</code>).</p>

<p>Use it in your own page (the path depends on where you copy the file):</p>

<pre data-lang="html"><code>&lt;link rel="icon" href="/warehouse-map/favicon.ico" sizes="32x32"&gt;
&lt;link rel="icon" href="/warehouse-map/favicon.svg" type="image/svg+xml"&gt;
&lt;link rel="apple-touch-icon" href="/warehouse-map/apple-touch-icon.png"&gt;
&lt;meta name="theme-color" content="#1a73e8"&gt;

&lt;!-- React / Vite: put favicon.svg in public/ and use the same tags in index.html; Next.js: app/icon.svg (the file name is enough) --&gt;
&lt;!-- copy src/favicon.ico, src/favicon.svg and src/apple-touch-icon.png (180 px PNG) next to each other --&gt;</code></pre>
<p><b>Icons on the map.</b> The markers, buttons and gates use stroke icons from <a href="https://hugeicons.com" target="_blank" rel="noopener">Hugeicons</a> (MIT licence, see <code>src/ICONS-LICENSE.md</code>). They are 24 x 24, drawn with <code>currentColor</code>, so they follow the text colour in light and dark mode. The inner markup of every icon is in <code>src/icons.js</code> (<code>WarehouseIcons</code>):</p>

<pre data-lang="js"><code>const svg = '&lt;svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"&gt;' + WarehouseIcons.forklift + '&lt;/svg&gt;';
document.querySelector('#my-button').innerHTML = svg;      // a forklift icon in your own button
console.log(Object.keys(WarehouseIcons));                   // every icon name</code></pre>
<div class="note"><span>The map keeps its own colours for icons (white on dark markers, dark on light ones); icons in the cards and buttons use <code>currentColor</code>. If you change the favicon colour, change <code>fill="#1a73e8"</code> in <code>src/favicon.svg</code>, the <code>theme-color</code> and <code>color</code> values, and <code>theme_color</code> in <code>docs/site.webmanifest</code>.</span></div>
`,si:`


<ul><li><b>Header:</b> \u0DB8\u0DCF\u0DAD\u0DD8\u0D9A\u0DCF\u0DC0, \u0D9C\u0DB6\u0DA9\u0DCF menu \u0D91\u0D9A\u0D9A\u0DCA (\u0DB1\u0DB8, \u0DAD\u0DA7\u0DCA\u0DA7\u0DD4\u0DC0, \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA, \u0D9A\u0DDA\u0DAD\u0DBA; \u0D8A\u0DAD\u0DBD \u0DBA\u0DAD\u0DD4\u0DBB\u0DD4, Enter, Esc), \u0DAD\u0DA7\u0DCA\u0DA7\u0DD4 chip \u0D91\u0D9A, pills \u0DAD\u0DD4\u0DB1\u0D9A\u0DCA <b>\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA / Forklifts \u0DC3\u0DC4 robots / Alerts</b> \u0DC3\u0DC4 \u0D92\u0DC0\u0DCF\u0DA7 \u0DBA\u0DA7\u0DD2\u0DB1\u0DCA \u0DBB\u0DAD\u0DD4 \u0DAD\u0DD2\u0DAD\u0D9A\u0DCA \u0DC3\u0DB8\u0D9F <b>Live</b> (\u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0\u0DAD\u0DCF\u0DC0 \u0DB1\u0DD0\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7 \u0D85\u0DC5\u0DD4 <b>Offline</b>).</li><li><b>Pills \u0DBA\u0DB1\u0DD4 drop-down \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4:</b> \u0D91\u0D9A\u0D9A\u0DCA \u0D94\u0DB6\u0DCF \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA, vehicles \u0DC4\u0DDD alerts \u0D9A\u0DDA\u0DAD\u0DBA, \u0DB1\u0DB8, \u0DAD\u0DAD\u0DCA\u0DAD\u0DCA\u0DC0\u0DBA \u0DC3\u0DB8\u0D9F \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1; \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0D9A\u0DCA \u0D94\u0DB6\u0DCF \u0D92 \u0DAD\u0DD0\u0DB1\u0DA7 \u0DBA\u0DB1\u0DCA\u0DB1. \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3\u0DC0 \u0DBA\u0DCF\u0DC0\u0DAD\u0DCA\u0D9A\u0DCF\u0DBD\u0DD3\u0DB1 \u0DC0\u0DDA.</li><li><b>Legend:</b> Rack design / Stock level \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DB1 switch \u0D91\u0D9A\u0D9A\u0DCA \u0DC3\u0DC4 Gates, Roads, Places, Live \u0D9A\u0DDC\u0DA7\u0DC3\u0DCA \u0DC3\u0DC4\u0DD2\u0DAD \u0DC4\u0D9A\u0DD4\u0DC5\u0DB1 \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0D9A\u0DD2.</li><li><b>\u0DB4\u0DC4\u0DC5 \u0DC0\u0DB8:</b> scale bar \u0D91\u0D9A \u0DC3\u0DC4 layer \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DCA (roads, \u0DC0\u0DBB\u0DCA\u0DAB \u0D9A\u0DCA\u200D\u0DBB\u0DB8\u0DBA, \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 picks). <b>\u0DB4\u0DC4\u0DC5 \u0DAF\u0D9A\u0DD4\u0DAB:</b> zoom in/out, \u0DC3\u0DB3/\u0DC3\u0DD6\u0DBB\u0DCA\u0DBA theme \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8 \u0DC3\u0DC4 \u0DAD\u0DD2\u0DBB\u0DBA\u0DA7 \u0D9C\u0DD0\u0DBD\u0DB4\u0DD3\u0DB8.</li><li><b>\u0DC0\u0DD2\u0DBD\u0DCF\u0DC3\u0DBA:</b> 1 px borders, 4 px radius, box shadow \u0DB1\u0DD0\u0DAD, Google Sans, Hugeicons. Dark mode: <code>theme:'dark'</code>, <code>?theme=dark</code>, <code>map.setTheme('dark')</code> \u0DC4\u0DDD \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8.</li></ul>
<h3><span>Icons: browser tab icon \u0D91\u0D9A \u0DC3\u0DC4 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DDA icons</span></h3>

<p><b>Browser tab icon (favicon).</b> Package \u0D91\u0D9A\u0DDA \u0DC4\u0DD0\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0D9A\u0DA7\u0DB8 \u0D91\u0D9A\u0D9A\u0DCA \u0D87\u0DAD: \u0DBD\u0DDA\u0D9B\u0DB1\u0DBA, designer, \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC3\u0DC4 admin console tab \u0D91\u0D9A\u0DDA, bookmarks \u0DC3\u0DC4 history \u0DC4\u0DD2 \u0DB1\u0DD2\u0DBD\u0DCA \u0D9C\u0DB6\u0DA9\u0DCF icon \u0D91\u0D9A \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2. \u0DB4\u0DCA\u200D\u0DBB\u0DB0\u0DCF\u0DB1 \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0 \u0D9A\u0DD4\u0DA9\u0DCF SVG \u0D91\u0D9A\u0D9A\u0DD2, <code>src/favicon.svg</code> (\u0DC4\u0DD0\u0DB8 \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA\u0D9A\u0DB8 \u0DB4\u0DD0\u0DC4\u0DD0\u0DAF\u0DD2\u0DBD\u0DD2\u0DBA\u0DD2). SVG tab icons \u0DB1\u0DDC\u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 browsers \u0DC3\u0DC4 web views \u0DC3\u0DB3\u0DC4\u0DCF \u0D91\u0DB8 \u0DC4\u0DD0\u0DA9\u0DC0\u0DBD\u0DD2\u0DB1\u0DCA\u0DB8 \u0DC3\u0DD1\u0DAF\u0DD6 \u0DC3\u0DD0\u0DB6\u0DD1 \u0DB4\u0DD2\u0DB1\u0DCA\u0DAD\u0DD6\u0DBB \u0D9C\u0DDC\u0DB1\u0DD4 \u0D87\u0DAD: <code>src/favicon.ico</code> (16, 32, 48 px), <code>src/favicon-32.png</code>, <code>src/favicon-192.png</code> \u0DC3\u0DC4 <code>src/apple-touch-icon.png</code> (180 px, iPhone home screen). Server \u0D91\u0D9A <code>/favicon.ico</code>, <code>/favicon.svg</code> \u0DC3\u0DC4 <code>/apple-touch-icon.png</code> \u0DAF \u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB\u0DD4 \u0DAF\u0DD9\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF browsers 404 log \u0DB1\u0DDC\u0D9A\u0DBB\u0DBA\u0DD2. \u0DC4\u0DD0\u0DA9 \u0DC4\u0DDD \u0DB4\u0DCF\u0DA7 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DC5\u0DDC\u0DAD\u0DCA <code>node scripts/make-icons.js</code> (dependencies \u0DB1\u0DD0\u0DAD) \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB \u0DB4\u0DD2\u0DB1\u0DCA\u0DAD\u0DD6\u0DBB \u0D9C\u0DDC\u0DB1\u0DD4 \u0DB1\u0DD0\u0DC0\u0DAD \u0D85\u0DB3\u0DD2\u0DB1\u0DCA\u0DB1. \u0DBD\u0DDA\u0D9B\u0DB1\u0DBA\u0DA7 <code>docs/site.webmanifest</code> \u0DAF \u0D87\u0DAD, \u0D91\u0DB6\u0DD0\u0DC0\u0DD2\u0DB1\u0DCA browser menu \u0D91\u0D9A\u0DD9\u0DB1\u0DCA app \u0D91\u0D9A\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 install \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A (\u0D91\u0DB8 icon \u0D91\u0D9A\u0DB8, \u0DAF\u0DD4\u0DBB\u0D9A\u0DAE\u0DB1\u0DBA\u0DDA \u0DB1\u0DD2\u0DBD\u0DCA address bar \u0D91\u0D9A\u0D9A\u0DCA <code>theme-color</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA).</p>

<p>\u0D94\u0DB6\u0DDA\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DDA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA\u0DA7 (\u0DB8\u0DCF\u0DBB\u0DCA\u0D9C\u0DBA \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0 \u0DB4\u0DD2\u0DA7\u0DB4\u0DAD\u0DCA \u0D9A\u0DBB\u0DB1 \u0DAD\u0DD0\u0DB1 \u0D85\u0DB1\u0DD4\u0DC0):</p>
<pre data-lang="html"><code>&lt;link rel="icon" href="/warehouse-map/favicon.ico" sizes="32x32"&gt;
&lt;link rel="icon" href="/warehouse-map/favicon.svg" type="image/svg+xml"&gt;
&lt;link rel="apple-touch-icon" href="/warehouse-map/apple-touch-icon.png"&gt;
&lt;meta name="theme-color" content="#1a73e8"&gt;

&lt;!-- React / Vite: put favicon.svg in public/ and use the same tags in index.html; Next.js: app/icon.svg (the file name is enough) --&gt;
&lt;!-- copy src/favicon.ico, src/favicon.svg and src/apple-touch-icon.png (180 px PNG) next to each other --&gt;</code></pre>

<p><b>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DDA icons.</b> Markers, \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DCA \u0DC3\u0DC4 gates <a href="https://hugeicons.com" target="_blank" rel="noopener">Hugeicons</a> \u0DC0\u0DBD stroke icons \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2 (MIT licence, <code>src/ICONS-LICENSE.md</code> \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1). \u0D92\u0DC0\u0DCF 24 x 24, <code>currentColor</code> \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0D85\u0DB3\u0DD2\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF light \u0DC3\u0DC4 dark mode \u0D91\u0D9A\u0DDA \u0DB4\u0DD9\u0DC5 \u0DB4\u0DCF\u0DA7 \u0D85\u0DB1\u0DD4\u0D9C\u0DB8\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2. \u0DC4\u0DD0\u0DB8 icon \u0D91\u0D9A\u0D9A\u0DB8 \u0D85\u0DB7\u0DCA\u200D\u0DBA\u0DB1\u0DCA\u0DAD\u0DBB markup <code>src/icons.js</code> \u0DC4\u0DD2 (<code>WarehouseIcons</code>):</p>
<pre data-lang="js"><code>const svg = '&lt;svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"&gt;' + WarehouseIcons.forklift + '&lt;/svg&gt;';
document.querySelector('#my-button').innerHTML = svg;      // a forklift icon in your own button
console.log(Object.keys(WarehouseIcons));                   // every icon name</code></pre>
<div class="note"><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 icons \u0DC3\u0DB3\u0DC4\u0DCF \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA\u0DB8 \u0DB4\u0DCF\u0DA7 \u0DAD\u0DB6\u0DCF \u0D9C\u0DB1\u0DD3 (\u0D85\u0DB3\u0DD4\u0DBB\u0DD4 markers \u0DB8\u0DAD \u0DC3\u0DD4\u0DAF\u0DD4, \u0DBD\u0DCF \u0D92\u0DC0\u0DCF \u0DB8\u0DAD \u0D85\u0DB3\u0DD4\u0DBB\u0DD4); cards \u0DC3\u0DC4 \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DCA \u0DC0\u0DBD icons <code>currentColor</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2. Favicon \u0DB4\u0DCF\u0DA7 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1\u0DDA \u0DB1\u0DB8\u0DCA, <code>src/favicon.svg</code> \u0DC4\u0DD2 <code>fill="#1a73e8"</code>, <code>theme-color</code> \u0DC3\u0DC4 <code>color</code> \u0D85\u0D9C\u0DBA\u0DB1\u0DCA, \u0DC3\u0DC4 <code>docs/site.webmanifest</code> \u0DC4\u0DD2 <code>theme_color</code> \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></div>
`}},colours:{id:"colours",cat:"features",title:{en:"Colour options and panels (with code)",si:"\u0DC0\u0DBB\u0DCA\u0DAB \u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4 \u0DC3\u0DC4 panels (\u0D9A\u0DDA\u0DAD \u0DC3\u0DB8\u0D9F)"},html:{en:`

<h3><span>The colours the map uses</span></h3>
<p><b>Stock level</b> (<code>colorMode: 'stock'</code>):</p>
<div class="sw">
<div><i style="background:#5f83b8"></i><span><b>Full</b><code>#5f83b8</code></span></div>
<div><i style="background:#a9bad4"></i><span><b>Half</b><code>#a9bad4</code></span></div>
<div><i style="background:#f0c36b"></i><span><b>Low</b><code>#f0c36b</code></span></div>
<div><i style="background:repeating-linear-gradient(45deg,#fff 0 4px,#d6456b 4px 6px)"></i><span><b>1-2 items</b><code>#d6456b</code> hatch</span></div>
<div><i style="background:#fff"></i><span><b>Empty</b><code>#ffffff</code> dashed</span></div></div>
<p><b>Rack design</b> (<code>colorMode: 'type'</code>, from <code>data/rack-types.json</code>), <b>gates</b>, <b>pick / search</b> and <b>Live</b>:</p>
<div class="sw">
<div><i style="background:#a9bad4"></i><span><b>Pallet rack</b><code>#a9bad4</code></span></div>
<div><i style="background:#8dc490"></i><span><b>Bulk floor</b><code>#8dc490</code></span></div>
<div><i style="background:#dcb88c"></i><span><b>Shelving</b><code>#dcb88c</code></span></div>
<div><i style="background:#a6d5e3"></i><span><b>Cold rack</b><code>#a6d5e3</code></span></div>
<div><i style="background:#5aa57f"></i><span><b>IN gate</b><code>#5aa57f</code></span></div>
<div><i style="background:#5b636e"></i><span><b>OUT gate</b><code>#5b636e</code></span></div>
<div><i style="background:#f08c2e"></i><span><b>Pick (live)</b><code>#f08c2e</code></span></div>
<div><i style="background:#f2a900"></i><span><b>Search</b><code>#f2a900</code></span></div>
<div><i style="background:#d92d3a"></i><span><b>Live</b><code>#d92d3a</code> / <code>#ff6b72</code></span></div></div>
<h3><span>1. Colour mode and theme (code)</span></h3>
<pre data-lang="js" data-file="colours.js"><code>WarehouseMap.mount(el, {
  baseUrl: 'http://127.0.0.1:5173',
  colorMode: 'stock',          // 'type' = rack design colours, 'stock' = stock level colours
  theme: 'auto'                // 'light' | 'dark' | 'auto' (follow the system)
}).then(map =&gt; {
  map.setColorMode('type');    // switch at run time (the legend and the palette button follow)
  map.setTheme('dark');        // or from a button of your own
  map.on('theme', t =&gt; console.log('theme is now', t));   // 'light' | 'dark'
  console.log(WarehouseMap.LEVELS.full.c);                // '#5f83b8'  (read-only palette)
});</code></pre>
<h3><span>2. Rack colours are data</span></h3>
<pre data-lang="js" data-file="data/rack-types.json"><code>[
  { "type": "pallet", "name": "Pallet rack", "color": "#a9bad4" },
  { "type": "bulk",   "name": "Bulk floor",  "color": "#8dc490" },
  { "type": "shelf",  "name": "Shelving",    "color": "#dcb88c" },
  { "type": "cold",   "name": "Cold rack",   "color": "#a6d5e3" }
]</code></pre>
<h3><span>3. Change the interface colours (CSS variables)</span></h3>
<p>The panels, pills, menus, legend and buttons use CSS variables on <code>.wm</code> (light) and <code>.wm.dark</code> (dark). Override them in your own stylesheet:</p>

<pre data-lang="css" data-file="my-theme.css"><code>.wm {                      /* light mode */
  --bg: #ffffff;           /* map background */
  --card: #ffffff;         /* panels, menus, buttons */
  --fg: #1f2a3c;           /* text */
  --muted: #7a8594;        /* small grey text */
  --line: #d9dde3;         /* 1px borders */
  --ink: #2b3a52;          /* icons, active borders */
  --navy: #2b3a52;         /* selected switch, filled controls */
  --c-live: #d92d3a;       /* Live dot and text */
}
.wm.dark {                 /* dark mode */
  --bg: #12161c; --card: #1d232c; --fg: #e6ebf2; --line: #343d4a;
  --ink: #c9d3e3; --navy: #3b4d6e; --c-live: #ff6b72;
}</code></pre>
<h3><span>4. The panels (header pills) and how to switch them</span></h3>
<p>The three header pills open <b>panels</b>: <i>Employees</i>, <i>Forklifts and robots</i> and <i>Alerts</i>. Each shows a list with code, name and status; a click on a row flies to that marker. They are filled from the live snapshot, so you only need to send the data.</p>

<pre data-lang="js" data-file="panels.js"><code>WarehouseMap.mount(el, {
  show: {
    pills: true,            // all three pills (false hides all)
    workersPill: true,      // Employees panel
    vehiclesPill: false,    // hide the Forklifts and robots panel
    alertsPill: true,       // Alerts panel
    liveBadge: true,        // red dot + Live / Offline
    legend: false,          // the legend card
    themeButton: true       // moon / sun button
  }
}).then(map =&gt; {
  map.setShow({ vehiclesPill: true });      // change later
  map.on('live', s =&gt; console.log(s.alerts.length, 'alerts'));   // every snapshot
  map.focusAt(40, 18, 25);                  // fly to x=40 m, y=18 m, 25 m wide
});</code></pre>
<p>Your own tooltip (replace the content, keep the style):</p>
<pre data-lang="js" data-file="tooltip.js"><code>WarehouseMap.mount(el, {
  tooltip: (info, html) =&gt; {
    // info.kind: 'bay' | 'gate' | 'worker' | 'vehicle' | 'cart' | 'restRoom'
    if (info.kind === 'gate') return '&lt;b&gt;' + info.gate.label + '&lt;/b&gt; - ' + (info.live ? info.live.status : '');
    return html;                           // keep the default for everything else
  }
});</code></pre>
`,si:`

<h3><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1 \u0DC0\u0DBB\u0DCA\u0DAB</span></h3>
<p><b>\u0DAD\u0DDC\u0D9C \u0DB8\u0DA7\u0DCA\u0DA7\u0DB8</b> (<code>colorMode: 'stock'</code>):</p>
<div class="sw">
<div><i style="background:#5f83b8"></i><span><b>Full</b><code>#5f83b8</code></span></div>
<div><i style="background:#a9bad4"></i><span><b>Half</b><code>#a9bad4</code></span></div>
<div><i style="background:#f0c36b"></i><span><b>Low</b><code>#f0c36b</code></span></div>
<div><i style="background:repeating-linear-gradient(45deg,#fff 0 4px,#d6456b 4px 6px)"></i><span><b>1-2 items</b><code>#d6456b</code> hatch</span></div>
<div><i style="background:#fff"></i><span><b>Empty</b><code>#ffffff</code> dashed</span></div></div>
<p><b>Rack \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA</b> (<code>colorMode: 'type'</code>, <code>data/rack-types.json</code> \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA), <b>gates</b>, <b>pick / search</b> \u0DC3\u0DC4 <b>Live</b>:</p>
<div class="sw">
<div><i style="background:#a9bad4"></i><span><b>Pallet rack</b><code>#a9bad4</code></span></div>
<div><i style="background:#8dc490"></i><span><b>Bulk floor</b><code>#8dc490</code></span></div>
<div><i style="background:#dcb88c"></i><span><b>Shelving</b><code>#dcb88c</code></span></div>
<div><i style="background:#a6d5e3"></i><span><b>Cold rack</b><code>#a6d5e3</code></span></div>
<div><i style="background:#5aa57f"></i><span><b>IN gate</b><code>#5aa57f</code></span></div>
<div><i style="background:#5b636e"></i><span><b>OUT gate</b><code>#5b636e</code></span></div>
<div><i style="background:#f08c2e"></i><span><b>Pick (live)</b><code>#f08c2e</code></span></div>
<div><i style="background:#f2a900"></i><span><b>Search</b><code>#f2a900</code></span></div>
<div><i style="background:#d92d3a"></i><span><b>Live</b><code>#d92d3a</code> / <code>#ff6b72</code></span></div></div>
<h3><span>1. \u0DC0\u0DBB\u0DCA\u0DAB \u0D9A\u0DCA\u200D\u0DBB\u0DB8\u0DBA \u0DC3\u0DC4 theme (\u0D9A\u0DDA\u0DAD\u0DBA)</span></h3>
<pre data-lang="js" data-file="colours.js"><code>WarehouseMap.mount(el, {
  baseUrl: 'http://127.0.0.1:5173',
  colorMode: 'stock',          // 'type' = rack design colours, 'stock' = stock level colours
  theme: 'auto'                // 'light' | 'dark' | 'auto' (follow the system)
}).then(map =&gt; {
  map.setColorMode('type');    // switch at run time (the legend and the palette button follow)
  map.setTheme('dark');        // or from a button of your own
  map.on('theme', t =&gt; console.log('theme is now', t));   // 'light' | 'dark'
  console.log(WarehouseMap.LEVELS.full.c);                // '#5f83b8'  (read-only palette)
});</code></pre>
<h3><span>2. Rack \u0DC0\u0DBB\u0DCA\u0DAB \u0DAF\u0DAD\u0DCA\u0DAD \u0DC0\u0DDA</span></h3>
<pre data-lang="js" data-file="data/rack-types.json"><code>[
  { "type": "pallet", "name": "Pallet rack", "color": "#a9bad4" },
  { "type": "bulk",   "name": "Bulk floor",  "color": "#8dc490" },
  { "type": "shelf",  "name": "Shelving",    "color": "#dcb88c" },
  { "type": "cold",   "name": "Cold rack",   "color": "#a6d5e3" }
]</code></pre>
<h3><span>3. Interface \u0DC0\u0DBB\u0DCA\u0DAB \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 (CSS variables)</span></h3>

<p>Panels, pills, menus, legend \u0DC3\u0DC4 \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DCA <code>.wm</code> (light) \u0DC3\u0DC4 <code>.wm.dark</code> (dark) \u0DB8\u0DAD CSS variables \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2. \u0D94\u0DB6\u0DDA\u0DB8 stylesheet \u0D91\u0D9A\u0DDA \u0D92\u0DC0\u0DCF override \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1:</p>
<pre data-lang="css" data-file="my-theme.css"><code>.wm {                      /* light mode */
  --bg: #ffffff;           /* map background */
  --card: #ffffff;         /* panels, menus, buttons */
  --fg: #1f2a3c;           /* text */
  --muted: #7a8594;        /* small grey text */
  --line: #d9dde3;         /* 1px borders */
  --ink: #2b3a52;          /* icons, active borders */
  --navy: #2b3a52;         /* selected switch, filled controls */
  --c-live: #d92d3a;       /* Live dot and text */
}
.wm.dark {                 /* dark mode */
  --bg: #12161c; --card: #1d232c; --fg: #e6ebf2; --line: #343d4a;
  --ink: #c9d3e3; --navy: #3b4d6e; --c-live: #ff6b72;
}</code></pre>
<h3><span>4. Panels (header pills) \u0DC3\u0DC4 \u0D92\u0DC0\u0DCF \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8</span></h3>

<p>Header pills \u0DAD\u0DD4\u0DB1 <b>panels</b> \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DBA\u0DD2: <i>\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA</i>, <i>Forklifts \u0DC3\u0DC4 robots</i> \u0DC3\u0DC4 <i>Alerts</i>. \u0DC4\u0DD0\u0DB8 \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 \u0D9A\u0DDA\u0DAD\u0DBA, \u0DB1\u0DB8, \u0DAD\u0DAD\u0DCA\u0DAD\u0DCA\u0DC0\u0DBA \u0DC3\u0DC4\u0DD2\u0DAD \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0\u0D9A\u0DCA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2; \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0D9A\u0DCA \u0D94\u0DB6\u0DB1\u0DC0\u0DD2\u0DA7 \u0D92 marker \u0D91\u0D9A\u0DA7 \u0DBA\u0DBA\u0DD2. \u0D92\u0DC0\u0DCF \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 snapshot \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DD2\u0DBB\u0DD9\u0DBA\u0DD2; \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF \u0D94\u0DB6\u0DA7 \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DD0\u0DC0\u0DD3\u0DB8 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0D95\u0DB1.</p>
<pre data-lang="js" data-file="panels.js"><code>WarehouseMap.mount(el, {
  show: {
    pills: true,            // all three pills (false hides all)
    workersPill: true,      // Employees panel
    vehiclesPill: false,    // hide the Forklifts and robots panel
    alertsPill: true,       // Alerts panel
    liveBadge: true,        // red dot + Live / Offline
    legend: false,          // the legend card
    themeButton: true       // moon / sun button
  }
}).then(map =&gt; {
  map.setShow({ vehiclesPill: true });      // change later
  map.on('live', s =&gt; console.log(s.alerts.length, 'alerts'));   // every snapshot
  map.focusAt(40, 18, 25);                  // fly to x=40 m, y=18 m, 25 m wide
});</code></pre>
<p>\u0D94\u0DB6\u0DDA\u0DB8 tooltip \u0D91\u0D9A (\u0D85\u0DB1\u0DCA\u0DAD\u0DBB\u0DCA\u0D9C\u0DAD\u0DBA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0DC0\u0DD2\u0DBD\u0DCF\u0DC3\u0DBA \u0DAD\u0DB6\u0DCF\u0D9C\u0DB1\u0DCA\u0DB1):</p>
<pre data-lang="js" data-file="tooltip.js"><code>WarehouseMap.mount(el, {
  tooltip: (info, html) =&gt; {
    // info.kind: 'bay' | 'gate' | 'worker' | 'vehicle' | 'cart' | 'restRoom'
    if (info.kind === 'gate') return '&lt;b&gt;' + info.gate.label + '&lt;/b&gt; - ' + (info.live ? info.live.status : '');
    return html;                           // keep the default for everything else
  }
});</code></pre>
`}},data:{id:"data",cat:"data",title:{en:"Data files",si:"Data files"},html:{en:`

<table><tr><th>File</th><th><span>Contents</span></th></tr>
<tr><td><code>warehouses.json</code></td><td><span>Size, area, outline, zones, aisles (lanes), gates (docks), racks and bays, parking, rest rooms, packing stations, cart stands, country.</span></td></tr>
<tr><td><code>locations.json</code></td><td><span>Every stocked bin: code, item, quantity, capacity, sold, returned, adjusted.</span></td></tr>
<tr><td><code>items.json</code>, <code>stock-summary.json</code></td><td><span>40 items; total stock per item and per warehouse.</span></td></tr>
<tr><td><code>rack-types.json</code>, <code>meta.json</code></td><td><span>Rack designs and colours; units, coordinate system, capacities.</span></td></tr>
<tr><td><code>rest-rooms.json</code></td><td><span>Rest room summary: location, size, area, door, seats, capacity, packing stations.</span></td></tr>
<tr><td><code>fleet.json</code></td><td><span>Start counts per warehouse and <code>maxOpenOrders</code>.</span></td></tr>
<tr><td><code>rules.json</code></td><td><span>Picking, packing, traffic and parking rules.</span></td></tr>
<tr><td><code>countries.json</code>, <code>identities.json</code></td><td><span>Traffic side per country; employee names and overrides.</span></td></tr></table>
<p>To change the layout, edit the spec at the top of <code>scripts/generate-data.js</code> (sizes, outline, lanes, gates, regions, rest room sizes, packing stations, cart stands), run it, then <code>npm run validate</code> and <code>npm run bundle</code>. To use real data, replace the files (or send live data with the API) and keep the structure in <code>schema/</code>.</p>

`,si:`

<table><tr><th>File</th><th><span>\u0D85\u0DB1\u0DCA\u0DAD\u0DBB\u0DCA\u0D9C\u0DAD\u0DBA</span></th></tr>
<tr><td><code>warehouses.json</code></td><td><span>\u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA, \u0DC0\u0DBB\u0DCA\u0D9C\u0DB5\u0DBD\u0DBA, outline, zones, aisles (lanes), gates (docks), racks \u0DC3\u0DC4 bays, parking, rest rooms, packing stations, cart stands, \u0DBB\u0DA7.</span></td></tr>
<tr><td><code>locations.json</code></td><td><span>\u0DAD\u0DDC\u0D9C \u0D87\u0DAD\u0DD2 \u0DC4\u0DD0\u0DB8 bin \u0D91\u0D9A\u0D9A\u0DCA\u0DB8: \u0D9A\u0DDA\u0DAD\u0DBA, item, \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA, \u0DB0\u0DCF\u0DBB\u0DD2\u0DAD\u0DCF\u0DC0, \u0DC0\u0DD2\u0D9A\u0DD4\u0DAB\u0DD4\u0DB8\u0DCA, \u0D86\u0DB4\u0DC3\u0DD4, \u0D9C\u0DD0\u0DBD\u0DB4\u0DD4\u0DB8\u0DCA.</span></td></tr>
<tr><td><code>items.json</code>, <code>stock-summary.json</code></td><td><span>Items 40\u0D9A\u0DCA; item \u0D91\u0D9A\u0D9A\u0DA7 \u0DC3\u0DC4 \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DA7 \u0DB8\u0DD4\u0DC5\u0DD4 \u0DAD\u0DDC\u0D9C\u0DBA.</span></td></tr>
<tr><td><code>rack-types.json</code>, <code>meta.json</code></td><td><span>Rack \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB \u0DC3\u0DC4 \u0DC0\u0DBB\u0DCA\u0DAB; \u0D92\u0D9A\u0D9A, \u0D9B\u0DAB\u0DCA\u0DA9\u0DCF\u0D82\u0D9A \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA, \u0DB0\u0DCF\u0DBB\u0DD2\u0DAD\u0DCF.</span></td></tr>
<tr><td><code>rest-rooms.json</code></td><td><span>Rest room \u0DC3\u0DCF\u0DBB\u0DCF\u0D82\u0DC1\u0DBA: \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1\u0DBA, \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA, \u0DC0\u0DBB\u0DCA\u0D9C\u0DB5\u0DBD\u0DBA, \u0DAF\u0DDC\u0DBB, \u0D86\u0DC3\u0DB1, \u0DB0\u0DCF\u0DBB\u0DD2\u0DAD\u0DCF\u0DC0, packing stations.</span></td></tr>
<tr><td><code>fleet.json</code></td><td><span>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DA7 \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0D9A \u0D9C\u0DAB\u0DB1\u0DCA \u0DC3\u0DC4 <code>maxOpenOrders</code>.</span></td></tr>
<tr><td><code>rules.json</code></td><td><span>Picking, packing, \u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1 \u0DC3\u0DC4 parking \u0DB1\u0DD3\u0DAD\u0DD2.</span></td></tr>
<tr><td><code>countries.json</code>, <code>identities.json</code></td><td><span>\u0DBB\u0DA7\u0D9A\u0DA7 \u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD; \u0DC3\u0DDA\u0DC0\u0D9A \u0DB1\u0DB8\u0DCA \u0DC3\u0DC4 overrides.</span></td></tr></table>

<p>Layout \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 <code>scripts/generate-data.js</code> \u0DC4\u0DD2 \u0D89\u0DC4\u0DC5 spec \u0D91\u0D9A (\u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB, outline, lanes, gates, regions, rest room \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB, packing stations, cart stands) \u0DC3\u0D82\u0DC3\u0DCA\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DBB, \u0D91\u0DBA \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB, \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 <code>npm run validate</code> \u0DC3\u0DC4 <code>npm run bundle</code> \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0DC3\u0DD0\u0DB6\u0DD1 \u0DAF\u0DAD\u0DCA\u0DAD \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA\u0DA7 \u0D9C\u0DDC\u0DB1\u0DD4 \u0DB4\u0DCA\u200D\u0DBB\u0DAD\u0DD2\u0DC3\u0DCA\u0DAE\u0DCF\u0DB4\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (\u0DC4\u0DDD API \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1) \u0DC3\u0DC4 <code>schema/</code> \u0DC4\u0DD2 \u0DC0\u0DCA\u200D\u0DBA\u0DD4\u0DC4\u0DBA \u0DAD\u0DB6\u0DCF\u0D9C\u0DB1\u0DCA\u0DB1.</p>
`}},api:{id:"api",cat:"data",title:{en:"API reference",si:"API \u0DBA\u0DDC\u0DB8\u0DD4\u0DC0"},html:{en:`

<div class="scroll"><table><tr><th>Method</th><th>URL</th><th><span>Purpose</span></th></tr>
<tr><td>GET</td><td><code>/api/layout</code></td><td><span>Warehouses, rack types, items.</span></td></tr>
<tr><td>GET</td><td><code>/api/live?warehouse=W1</code></td><td><span>Snapshot: vehicles, workers, carts, alerts, picks, gates, traffic, stats.</span></td></tr>
<tr><td>GET</td><td><code>/api/stream?warehouse=W1</code></td><td><span>The same snapshot every second (Server-Sent Events).</span></td></tr>
<tr><td>GET</td><td><code>/api/fill?warehouse=W1</code></td><td><span>Stock level per bay.</span></td></tr>
<tr><td>GET</td><td><code>/api/bay/W1-R01-BY001</code></td><td><span>Bins of one bay.</span></td></tr>
<tr><td>GET</td><td><code>/api/search?q=tea&amp;warehouse=W1</code>, <code>/api/stock/ITM-004</code></td><td><span>Find items and where they are stored.</span></td></tr>
<tr><td>GET</td><td><code>/api/gates?warehouse=W1</code></td><td><span>Gate counters and totals.</span></td></tr>
<tr><td>GET</td><td><code>/api/restrooms?warehouse=W1</code></td><td><span>Rest room details.</span></td></tr>
<tr><td>GET</td><td><code>/api/health</code>, <code>/api/report?warehouse=W1</code></td><td><span>Monitoring (no key, no limit) and a summary: orders, stock levels, gates, fleet.</span></td></tr>
<tr><td>POST</td><td><code>/api/picks/assign</code>, <code>/api/picks/picked</code></td><td><code>{"warehouse":"W1","id":"PK-0001","entityId":"E7"}</code> <span>(your backend gives a pick to a unit / marks it collected; the unit moves on to its next item)</span></td></tr>
<tr><td>POST</td><td><code>/api/picks/update</code></td><td><code>{"warehouse":"W1","id":"PK-0001","status":"done"}</code> <span>(an outside system drives an order)</span></td></tr>
<tr><td>GET</td><td><code>/api/rules</code></td><td><span>The rules file.</span></td></tr>
<tr><td>GET / POST</td><td><code>/api/traffic</code></td><td><span>Read or set the traffic side (country or 1 / 0).</span></td></tr>
<tr><td>GET / POST</td><td><code>/api/fleet</code></td><td><span>Read or change employee, forklift, robot and cart counts.</span></td></tr>
<tr><td>POST</td><td><code>/api/identity</code></td><td><span>Rename an employee, forklift, robot or cart; for an employee also set <code>phone</code>.</span></td></tr>
<tr><td>POST</td><td><code>/api/picks</code></td><td><code>{"sku":"ITM-004","qty":15,"warehouse":"W1"}</code></td></tr>
<tr><td>POST</td><td><code>/api/movements</code></td><td><code>{"code":"W1-R01-BY001-S1-BN1","type":"return","qty":3}</code> (return, adjust, sale, receive)</td></tr>
<tr><td>POST</td><td><code>/api/gates/events</code></td><td><code>{"gate":"W1-IN-1","trucks":1,"pallets":12,"queue":2,"status":"busy"}</code></td></tr>
<tr><td>POST</td><td><code>/api/live</code></td><td><span>Push your own vehicles and workers (fields: <code>id</code>, <code>x</code>, <code>y</code>, <code>status</code>, <code>task</code> ...). See "What data to pass (2)".</span></td></tr></table></div>
`,si:`

<div class="scroll"><table><tr><th>Method</th><th>URL</th><th><span>\u0D9A\u0DCF\u0DBB\u0DCA\u0DBA\u0DBA</span></th></tr>
<tr><td>GET</td><td><code>/api/layout</code></td><td><span>\u0D9C\u0DB6\u0DA9\u0DCF, rack \u0DC0\u0DBB\u0DCA\u0D9C, items.</span></td></tr>
<tr><td>GET</td><td><code>/api/live?warehouse=W1</code></td><td><span>Snapshot: vehicles, workers, carts, alerts, picks, gates, traffic, stats.</span></td></tr>
<tr><td>GET</td><td><code>/api/stream?warehouse=W1</code></td><td><span>\u0D91\u0DB8 snapshot \u0D91\u0D9A\u0DB8 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA (Server-Sent Events).</span></td></tr>
<tr><td>GET</td><td><code>/api/fill?warehouse=W1</code></td><td><span>Bay \u0D91\u0D9A\u0D9A\u0DA7 \u0DAD\u0DDC\u0D9C \u0DB8\u0DA7\u0DCA\u0DA7\u0DB8.</span></td></tr>
<tr><td>GET</td><td><code>/api/bay/W1-R01-BY001</code></td><td><span>\u0D91\u0D9A bay \u0D91\u0D9A\u0D9A bins.</span></td></tr>
<tr><td>GET</td><td><code>/api/search?q=tea&amp;warehouse=W1</code>, <code>/api/stock/ITM-004</code></td><td><span>Items \u0DC3\u0DC4 \u0D92\u0DC0\u0DCF \u0D9C\u0DB6\u0DA9\u0DCF \u0D9A\u0DBB \u0D87\u0DAD\u0DD2 \u0DAD\u0DD0\u0DB1\u0DCA \u0DC3\u0DDC\u0DBA\u0DBA\u0DD2.</span></td></tr>
<tr><td>GET</td><td><code>/api/gates?warehouse=W1</code></td><td><span>Gate \u0D9C\u0DAB\u0DB1\u0DCA \u0DC3\u0DC4 \u0D91\u0D9A\u0DAD\u0DD4.</span></td></tr>
<tr><td>GET</td><td><code>/api/restrooms?warehouse=W1</code></td><td><span>Rest room \u0DC0\u0DD2\u0DC3\u0DCA\u0DAD\u0DBB.</span></td></tr>
<tr><td>GET</td><td><code>/api/health</code>, <code>/api/report?warehouse=W1</code></td><td><span>\u0D85\u0DB0\u0DD3\u0D9A\u0DCA\u0DC2\u0DAB\u0DBA (key \u0DB1\u0DD0\u0DAD, \u0DC3\u0DD3\u0DB8\u0DCF\u0DC0 \u0DB1\u0DD0\u0DAD) \u0DC3\u0DC4 \u0DC3\u0DCF\u0DBB\u0DCF\u0D82\u0DC1\u0DBA: \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA, \u0DAD\u0DDC\u0D9C \u0DB8\u0DA7\u0DCA\u0DA7\u0DB8\u0DCA, gates, fleet.</span></td></tr>
<tr><td>POST</td><td><code>/api/picks/assign</code>, <code>/api/picks/picked</code></td><td><code>{"warehouse":"W1","id":"PK-0001","entityId":"E7"}</code> <span>(\u0D94\u0DB6\u0DDA backend \u0D91\u0D9A pick \u0D91\u0D9A\u0D9A\u0DCA \u0D92\u0D9A\u0D9A\u0DBA\u0D9A\u0DA7 \u0DAF\u0DD9\u0DBA\u0DD2 / \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DC5\u0DCF \u0D9A\u0DD2\u0DBA\u0DCF \u0DC3\u0DBD\u0D9A\u0DD4\u0DAB\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2; \u0D92\u0D9A\u0D9A\u0DBA \u0D8A\u0DC5\u0D9F item \u0D91\u0D9A\u0DA7 \u0DBA\u0DBA\u0DD2)</span></td></tr>
<tr><td>POST</td><td><code>/api/picks/update</code></td><td><code>{"warehouse":"W1","id":"PK-0001","status":"done"}</code> <span>(\u0DB4\u0DD2\u0DA7\u0DAD \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA\u0D9A\u0DCA \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0D9A\u0DCA \u0DB4\u0DCF\u0DBD\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2)</span></td></tr>
<tr><td>GET</td><td><code>/api/rules</code></td><td><span>Rules \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0.</span></td></tr>
<tr><td>GET / POST</td><td><code>/api/traffic</code></td><td><span>\u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD \u0D9A\u0DD2\u0DBA\u0DC0\u0DBA\u0DD2 / \u0DC3\u0D9A\u0DC3\u0DBA\u0DD2 (\u0DBB\u0DA7 \u0DC4\u0DDD 1 / 0).</span></td></tr>
<tr><td>GET / POST</td><td><code>/api/fleet</code></td><td><span>\u0DC3\u0DDA\u0DC0\u0D9A, forklift, robot, cart \u0D9C\u0DAB\u0DB1\u0DCA \u0D9A\u0DD2\u0DBA\u0DC0\u0DBA\u0DD2 / \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td>POST</td><td><code>/api/identity</code></td><td><span>\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4, forklift, robot \u0DC4\u0DDD cart \u0D91\u0D9A\u0D9A \u0DB1\u0DB8 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td>POST</td><td><code>/api/picks</code></td><td><code>{"sku":"ITM-004","qty":15,"warehouse":"W1"}</code></td></tr>
<tr><td>POST</td><td><code>/api/movements</code></td><td><code>{"code":"W1-R01-BY001-S1-BN1","type":"return","qty":3}</code> (return, adjust, sale, receive)</td></tr>
<tr><td>POST</td><td><code>/api/gates/events</code></td><td><code>{"gate":"W1-IN-1","trucks":1,"pallets":12,"queue":2,"status":"busy"}</code></td></tr>
<tr><td>POST</td><td><code>/api/live</code></td><td><span>\u0D94\u0DB6\u0DDA\u0DB8 vehicles \u0DC3\u0DC4 workers \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1 (fields: <code>id</code>, <code>x</code>, <code>y</code>, <code>status</code>, <code>task</code> ...). "What data to pass (2)" \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1.</span></td></tr></table></div>
`}},make:{id:"make",cat:"tools",title:{en:"Make your own warehouse (generator)",si:"\u0D94\u0DB6\u0DDA\u0DB8 \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DCA \u0DC3\u0DD1\u0DAF\u0DD3\u0DB8 (generator)"},html:{en:`

<p>You do not have to write the layout JSON by hand. <code>scripts/generate-data.js</code> reads a short <b>spec</b> per warehouse and writes every data file: aisles, gates, racks packed into the free areas, bays, shelves, bins, items, stock, parking, rest room, packing stations and cart stands.</p>

<pre data-lang="js" data-file="scripts/generate-data.js"><code>{ code: 'W2', country: 'LK', name: 'Small storeroom', floor: 'Floor 1', w: 52, h: 38,
  outline: [[0,0],[52,0],[52,38],[0,38]], zones: [],
  // gates: [IN or OUT, wall, position along the wall, centre]   (3 or 5 of each)
  gates: [['inbound','left',0,9.5], ['inbound','left',0,23.5], ['inbound','bottom',38,29.5],
          ['outbound','right',52,11], ['outbound','right',52,30], ['outbound','bottom',38,45.5]],
  // aisles: lists of [x, y] points (metres); they get a go and a come road
  lanes: [[[3,9.5],[29.5,9.5]], [[3,23.5],[29.5,23.5]], [[29.5,9.5],[29.5,35]]],
  parking: [{ kind: 'forklift', from: [29.5,16.5], dir: [-1,0], len: 24, max: 6 }],
  rest: { sizes: [[8,6],[7,5]] },        // rest room sizes to try, best place is chosen
  pack: { stations: 1 },                 // packing stations near the OUT gates
  carts: { stands: 2, perStand: 4 },     // cart stands and carts in each
  spots: [[29.5,23.5,'charging'], [47,30,'station']],
  blocks: [[32,31.2,41,38]],             // keep this area free of racks
  // regions between the aisles that are filled with racks of one design
  regions: [[3.6,0,29.5,9.5,'shelf'], [3.6,23.5,29.5,38,'pallet'], [29.5,11,45.5,30,'pallet']] }</code></pre>
<ol class="steps">
<li><span>Edit the spec (or add a new one next to it).</span></li>
<li><span>Generate, check, bundle and start:</span>
<pre data-lang="term"><code>> node scripts/generate-data.js
W1 racks 29  bays 678  bins 5424  rack coverage 21.06%
W2 racks 4  bays 125  bins 1000  rack coverage 13.02%
> npm run validate
OK  warehouses=3 racks=41 locations=7901 items=40 requirements=64
> npm run bundle
dist/warehouse-data.json written
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre></li>
<li><span>If <code>validate</code> complains (a rack too close to an aisle, a gate not on an aisle, a road that does not join the others) change the spec and run it again. The message names the warehouse and the part.</span></li>
</ol>
<p>Other files you can edit by hand: <code>data/fleet.json</code> (how many forklifts, robots, employees), <code>data/rules.json</code> (picking, packing, traffic, parking), <code>data/countries.json</code> (which side), <code>data/identities.json</code> (names).</p>

`,si:`


<p>Layout JSON \u0D85\u0DAD\u0DD2\u0DB1\u0DCA \u0DBD\u0DD2\u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4 \u0DB1\u0DD0\u0DAD. <code>scripts/generate-data.js</code> \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DA7 \u0D9A\u0DD9\u0DA7\u0DD2 <b>spec</b> \u0D91\u0D9A\u0D9A\u0DCA \u0D9A\u0DD2\u0DBA\u0DC0\u0DCF \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 data files \u0DBD\u0DD2\u0DBA\u0DBA\u0DD2: aisles, gates, \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DB4\u0DCA\u200D\u0DBB\u0DAF\u0DDA\u0DC1\u0DC0\u0DBD\u0DA7 \u0DB4\u0DD4\u0DBB\u0DC0\u0DB1 racks, bays, shelves, bins, items, \u0DAD\u0DDC\u0D9C\u0DBA, parking, rest room, packing stations \u0DC3\u0DC4 cart stands.</p>
<pre data-lang="js" data-file="scripts/generate-data.js"><code>{ code: 'W2', country: 'LK', name: 'Small storeroom', floor: 'Floor 1', w: 52, h: 38,
  outline: [[0,0],[52,0],[52,38],[0,38]], zones: [],
  // gates: [IN or OUT, wall, position along the wall, centre]   (3 or 5 of each)
  gates: [['inbound','left',0,9.5], ['inbound','left',0,23.5], ['inbound','bottom',38,29.5],
          ['outbound','right',52,11], ['outbound','right',52,30], ['outbound','bottom',38,45.5]],
  // aisles: lists of [x, y] points (metres); they get a go and a come road
  lanes: [[[3,9.5],[29.5,9.5]], [[3,23.5],[29.5,23.5]], [[29.5,9.5],[29.5,35]]],
  parking: [{ kind: 'forklift', from: [29.5,16.5], dir: [-1,0], len: 24, max: 6 }],
  rest: { sizes: [[8,6],[7,5]] },        // rest room sizes to try, best place is chosen
  pack: { stations: 1 },                 // packing stations near the OUT gates
  carts: { stands: 2, perStand: 4 },     // cart stands and carts in each
  spots: [[29.5,23.5,'charging'], [47,30,'station']],
  blocks: [[32,31.2,41,38]],             // keep this area free of racks
  // regions between the aisles that are filled with racks of one design
  regions: [[3.6,0,29.5,9.5,'shelf'], [3.6,23.5,29.5,38,'pallet'], [29.5,11,45.5,30,'pallet']] }</code></pre>
<ol class="steps">
<li><span>Spec \u0D91\u0D9A \u0DC3\u0D82\u0DC3\u0DCA\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (\u0DC4\u0DDD \u0D92 \u0D85\u0DC3\u0DBD \u0D85\u0DBD\u0DD4\u0DAD\u0DCA \u0D91\u0D9A\u0D9A\u0DCA \u0D91\u0D9A\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1).</span></li>
<li><span>Generate, check, bundle \u0DC3\u0DC4 start \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1:</span>
<pre data-lang="term"><code>> node scripts/generate-data.js
W1 racks 29  bays 678  bins 5424  rack coverage 21.06%
W2 racks 4  bays 125  bins 1000  rack coverage 13.02%
> npm run validate
OK  warehouses=3 racks=41 locations=7901 items=40 requirements=64
> npm run bundle
dist/warehouse-data.json written
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre></li>
<li><span><code>validate</code> \u0DAF\u0DDD\u0DC2\u0DBA\u0D9A\u0DCA \u0D9A\u0DD3\u0DC0\u0DDC\u0DAD\u0DCA (rack \u0D91\u0D9A\u0D9A\u0DCA aisle \u0D91\u0D9A\u0D9A\u0DA7 \u0DC5\u0D82, gate \u0D91\u0D9A\u0D9A\u0DCA aisle \u0D91\u0D9A\u0D9A \u0DB1\u0DD0\u0DAD, \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DA7 \u0DB1\u0DDC\u0D9C\u0DD0\u0DBD\u0DB4\u0DD9\u0DB1 \u0DB4\u0DCF\u0DBB\u0D9A\u0DCA) spec \u0D91\u0D9A \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB \u0DB1\u0DD0\u0DC0\u0DAD \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0DB4\u0DAB\u0DD2\u0DC0\u0DD2\u0DA9\u0DBA\u0DDA \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 \u0DC3\u0DC4 \u0D9A\u0DDC\u0DA7\u0DC3 \u0DB1\u0DB8\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2.</span></li>
</ol>

<p>\u0D85\u0DAD\u0DD2\u0DB1\u0DCA \u0DC3\u0D82\u0DC3\u0DCA\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0D9C\u0DDC\u0DB1\u0DD4: <code>data/fleet.json</code> (forklifts, robots, \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA \u0D9A\u0DD3\u0DBA\u0DAF), <code>data/rules.json</code> (picking, packing, traffic, parking), <code>data/countries.json</code> (\u0D9A\u0DD4\u0DB8\u0DB1 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD), <code>data/identities.json</code> (\u0DB1\u0DB8\u0DCA).</p>
`}},tests:{id:"tests",cat:"operate",title:{en:"Checks and tests",si:"\u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0DC3\u0DC4 tests"},html:{en:`

<pre data-lang="term"><code>> npm run validate
OK  warehouses=3 racks=41 locations=7901 items=40 requirements=67
> npm test
\u2714 demo server: data and API (4749ms)
\u2714 security: API key and rate limit (999ms)
\u2714 external data mode: only your own data (7357ms)
\u2714 saved state survives a restart (3512ms)
\u2714 package files (197ms)
\u2139 tests 30
\u2139 pass 30
\u2139 fail 0</code></pre>
<ul><li><code>npm run validate</code> checks the data: racks inside the outline and clear of aisles, gates on aisles, IN/OUT counts (3 or 5), no loose road ends, <b>one connected road network</b>, no road through a rest room, parking, cart stands, packing stations, fleet fits the parking slots, countries and the requirements list.</li><li><code>npm test</code> (<b>42 automatic tests</b>, Node's built-in runner, no packages) starts the real server on a free port and checks: every endpoint and its errors, pushed rows, alerts, orders, stock movements, gate close / open with a reason, fleet limits (409), traffic side, report, rest rooms, path traversal and bad bodies, <b>API key, <code>PROTECT_READS</code>, rate limit (429), CORS</b>, <b>external mode</b> (nothing simulated, rows time out, an outside system drives an order), <b>saved state across a restart</b>, the package files and exports, the TypeScript types and the two-language docs.</li><li><code>viewer/selftest.html</code> (open it with the server running) runs <b>60 checks in a real browser</b> on the library: mount, bays, markers, pills, show / hide, light and dark, colour mode, click and hover, keyboard, destroy, and a <b>load test with 500 vehicles + 500 employees</b> (about 30 ms per update once a second).</li><li><code>npm run check:live -- W1 240</code> and <code>npm run check:fleet -- W1</code> watch the running simulation (traffic, picking, parking, rest room, drivers, carts). They depend on random simulation, so run them a few times.</li><li><b>CI:</b> <code>.github/workflows/ci.yml</code> runs validate, the tests and <code>npm pack</code> on Windows, Linux and macOS with Node 18, 20 and 22 on every push.</li></ul>

`,si:`

<pre data-lang="term"><code>> npm run validate
OK  warehouses=3 racks=41 locations=7901 items=40 requirements=67
> npm test
\u2714 demo server: data and API (4749ms)
\u2714 security: API key and rate limit (999ms)
\u2714 external data mode: only your own data (7357ms)
\u2714 saved state survives a restart (3512ms)
\u2714 package files (197ms)
\u2139 tests 30
\u2139 pass 30
\u2139 fail 0</code></pre>

<ul><li><code>npm run validate</code> \u0DAF\u0DAD\u0DCA\u0DAD \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2: racks outline \u0D87\u0DAD\u0DD4\u0DC5\u0DDA \u0DC3\u0DC4 aisles \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0D88\u0DAD\u0DD2\u0DB1\u0DCA, gates aisles \u0DC0\u0DBD, IN/OUT \u0D9C\u0DAB\u0DB1 (3 \u0DC4\u0DDD 5), \u0DB4\u0DCF\u0DBB\u0DCA \u0D9A\u0DD9\u0DC5\u0DC0\u0DBB \u0DBD\u0DD2\u0DC4\u0DD2\u0DBD\u0DCA \u0DB1\u0DD0\u0DAD, <b>\u0D91\u0D9A \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0 \u0DB4\u0DCF\u0DBB \u0DA2\u0DCF\u0DBD\u0DBA\u0D9A\u0DCA</b>, rest room \u0DC4\u0DBB\u0DC4\u0DCF \u0DB4\u0DCF\u0DBB\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD, parking, cart stands, packing stations, fleet parking slots \u0DC0\u0DBD\u0DA7 \u0D9C\u0DD0\u0DBD\u0DB4\u0DDA, \u0DBB\u0DA7\u0DC0\u0DBD\u0DCA \u0DC3\u0DC4 \u0D85\u0DC0\u0DC1\u0DCA\u200D\u0DBA\u0DAD\u0DCF \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0.</li><li><code>npm test</code> (<b>\u0DC3\u0DCA\u0DC0\u0DBA\u0D82\u0D9A\u0DCA\u200D\u0DBB\u0DD3\u0DBA tests 30\u0D9A\u0DCA</b>, Node \u0DC4\u0DD2 \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA runner \u0D91\u0D9A, packages \u0DB1\u0DD0\u0DAD) \u0DC3\u0DD0\u0DB6\u0DD1 server \u0D91\u0D9A \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA port \u0D91\u0D9A\u0D9A \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2: \u0DC4\u0DD0\u0DB8 endpoint \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 \u0DC3\u0DC4 \u0D91\u0DC4\u0DD2 \u0DAF\u0DDD\u0DC2, push \u0D9A\u0DC5 \u0DB4\u0DDA\u0DC5\u0DD2, alerts, \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA, \u0DAD\u0DDC\u0D9C \u0DA0\u0DBD\u0DB1, gate \u0DC0\u0DC3\u0DCF / \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8 \u0DC4\u0DDA\u0DAD\u0DD4\u0DC0 \u0DC3\u0DB8\u0D9F, fleet \u0DC3\u0DD3\u0DB8\u0DCF (409), \u0D9C\u0DB8\u0DB1\u0DCF\u0D9C\u0DB8\u0DB1 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD, \u0DC0\u0DCF\u0DBB\u0DCA\u0DAD\u0DCF\u0DC0, rest rooms, path traversal \u0DC3\u0DC4 \u0DC0\u0DD0\u0DBB\u0DAF\u0DD2 bodies, <b>API key, <code>PROTECT_READS</code>, rate limit (429), CORS</b>, <b>external \u0DB8\u0DCF\u0DAF\u0DD2\u0DBD\u0DD2\u0DBA</b> (\u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA \u0DB1\u0DDC\u0DC0\u0DDA, \u0DB4\u0DDA\u0DC5\u0DD2 time out \u0DC0\u0DDA, \u0DB4\u0DD2\u0DA7\u0DAD \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA\u0D9A\u0DCA \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0D9A\u0DCA \u0DB4\u0DCF\u0DBD\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2), <b>restart \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DB4\u0DC3\u0DD4\u0DC0\u0DAD\u0DCA \u0DC3\u0DD4\u0DBB\u0DD0\u0D9A\u0DD2 state \u0D91\u0D9A</b>, package \u0D9C\u0DDC\u0DB1\u0DD4 \u0DC3\u0DC4 exports, TypeScript types \u0DC3\u0DC4 \u0DB7\u0DCF\u0DC2\u0DCF \u0DAF\u0DD9\u0D9A\u0DDA docs.</li><li><code>viewer/selftest.html</code> (server \u0D91\u0D9A \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DB1 \u0DC0\u0DD2\u0DA7 \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1) library \u0D91\u0D9A \u0DB8\u0DAD <b>\u0DC3\u0DD0\u0DB6\u0DD1 browser \u0D91\u0D9A\u0D9A checks 30\u0D9A\u0DCA</b> \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2: mount, bays, markers, pills, show / hide, light \u0DC3\u0DC4 dark, \u0DC0\u0DBB\u0DCA\u0DAB \u0D9A\u0DCA\u200D\u0DBB\u0DB8\u0DBA, click \u0DC3\u0DC4 hover, keyboard, destroy, \u0DC3\u0DC4 <b>vehicles 500 + \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA 500 \u0DC3\u0DB8\u0D9F load test \u0D91\u0D9A\u0D9A\u0DCA</b> (\u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA \u0DBA\u0DCF\u0DC0\u0DAD\u0DCA\u0D9A\u0DCF\u0DBD\u0DD3\u0DB1\u0DBA\u0D9A\u0DA7 ms 30 \u0DB4\u0DB8\u0DAB).</li><li><code>npm run check:live -- W1 240</code> \u0DC3\u0DC4 <code>npm run check:fleet -- W1</code> \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC0\u0DB1 \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA \u0DB1\u0DBB\u0DB9\u0DBA\u0DD2 (traffic, picking, parking, rest room, \u0DBB\u0DD2\u0DBA\u0DAF\u0DD4\u0DBB\u0DB1\u0DCA, carts). \u0D92\u0DC0\u0DCF \u0D85\u0DC4\u0DB9\u0DD4 \u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA\u0D9A\u0DCA \u0DB8\u0DAD \u0DBB\u0DB3\u0DCF \u0DB4\u0DC0\u0DAD\u0DD2\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF \u0D9A\u0DD2\u0DC4\u0DD2\u0DB4 \u0DC0\u0DBB\u0D9A\u0DCA \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</li><li><b>CI:</b> <code>.github/workflows/ci.yml</code> \u0DC3\u0DD1\u0DB8 push \u0D91\u0D9A\u0D9A\u0DA7\u0DB8 Windows, Linux, macOS \u0DC4\u0DD2 Node 18, 20, 22 \u0DC3\u0DB8\u0D9F validate, tests \u0DC3\u0DC4 <code>npm pack</code> \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2.</li></ul>
`}},faq:{id:"faq",cat:"operate",title:{en:"Troubleshooting and limits",si:"\u0D9C\u0DD0\u0DA7\u0DC5\u0DD4 \u0DC0\u0DD2\u0DC3\u0DB3\u0DD3\u0DB8 \u0DC3\u0DC4 \u0DC3\u0DD3\u0DB8\u0DCF"},html:{en:`

<table><tr><th><span>Problem</span></th><th><span>Answer</span></th></tr>
<tr><td><span>The page is empty or says "start the server".</span></td><td><span>Run <code>npm start</code>. If you use another host or port, pass <code>baseUrl</code> or <code>?server=</code>.</span></td></tr>
<tr><td><span>Port 5173 is in use.</span></td><td><span>Stop the old server or run <code>node scripts/live-server.js 8080</code>.</span></td></tr>
<tr><td><span>No robots or no charger in W2.</span></td><td><span>W2 has 0 robots in <code>fleet.json</code>; chargers show only when robots exist.</span></td></tr>
<tr><td><span>A forklift does not move.</span></td><td><span>It has no order (robots take the smallest ones) or nobody is free in the rest room, or it has an alert (<code>skipVehiclesWithAlert</code>).</span></td></tr>
<tr><td><span>Fleet change is refused (HTTP 409).</span></td><td><span>More forklifts/robots than parking slots, or more carts than cart stand slots. The answer lists the capacity.</span></td></tr>
<tr><td><span>Fonts look different.</span></td><td><span>Google Sans is used if installed, otherwise Google Sans Flex is loaded from Google Fonts. <code>loadFont:false</code> turns that off.</span></td></tr></table>
<div class="warn"><span><b>What the package does not do (be aware):</b><ul><li>There is no ready-made connector for a particular WMS / ERP. You connect yours with the HTTP API (section "What data to pass (2)") or build the three endpoints yourself (Option B).</li><li>Security is an API key, a rate limit and a CORS setting. There are no user accounts or roles; put the server behind your own login / reverse proxy if people other than you can reach it.</li><li>One warehouse object is one floor. Several floors are several warehouse objects (the menu switches between them); there is no 3D, no rack side view and no inbound put-away flow.</li><li>There is no history or replay (only the live view and the summary at <code>/api/report</code>).</li><li>The simulation is random, so <code>check:live</code> numbers change from run to run; a few seconds of waiting at a junction is normal. W1 (the biggest hall) is the busiest, with the lowest throughput.</li><li>The dark map is produced with a colour filter, so rack colours look slightly different.</li><li>The Sinhala text has not been proof-read by a Sinhala editor. The Laravel and Flutter examples (and Blazor WebAssembly) were written from the frameworks' documentation and not run here; React, Razor Pages, Blazor Server, C# and Python were run.</li></ul></span></div>
`,si:`

<table><tr><th><span>\u0D9C\u0DD0\u0DA7\u0DC5\u0DD4\u0DC0</span></th><th><span>\u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB</span></th></tr>
<tr><td><span>\u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DC4\u0DD2\u0DC3\u0DCA, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA "start the server" \u0D9A\u0DD2\u0DBA\u0DBA\u0DD2.</span></td><td><span><code>npm start</code> \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA host/port \u0DB1\u0DB8\u0DCA <code>baseUrl</code> \u0DC4\u0DDD <code>?server=</code> \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><span>Port 5173 \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA\u0DDA \u0D87\u0DAD.</span></td><td><span>\u0DB4\u0DBB\u0DAB server \u0D91\u0D9A \u0DB1\u0DC0\u0DAD\u0DCA\u0DC0\u0DB1\u0DCA\u0DB1, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA <code>node scripts/live-server.js 8080</code>.</span></td></tr>
<tr><td><span>W2 \u0DC4\u0DD2 robots / charger \u0DB1\u0DD0\u0DAD.</span></td><td><span><code>fleet.json</code> \u0DC4\u0DD2 W2 robots 0\u0DBA\u0DD2; robots \u0DC3\u0DD2\u0DA7\u0DD2\u0DB1 \u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA chargers \u0DB4\u0DD9\u0DB1\u0DDA.</span></td></tr>
<tr><td><span>Forklift \u0D91\u0D9A\u0D9A\u0DCA \u0DA0\u0DBD\u0DB1\u0DBA \u0DB1\u0DDC\u0DC0\u0DDA.</span></td><td><span>\u0D91\u0DBA\u0DA7 \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD (\u0D9A\u0DD4\u0DA9\u0DCF\u0DB8 \u0D92\u0DC0\u0DCF robots \u0D9C\u0DB1\u0DD3), rest room \u0D91\u0D9A\u0DDA \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD, \u0DC4\u0DDD alert \u0D91\u0D9A\u0D9A\u0DCA \u0D87\u0DAD (<code>skipVehiclesWithAlert</code>).</span></td></tr>
<tr><td><span>Fleet \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA\u0D9A\u0DB8 \u0DB4\u0DCA\u200D\u0DBB\u0DAD\u0DD2\u0D9A\u0DCA\u0DC2\u0DDA\u0DB4 \u0DC0\u0DDA (HTTP 409).</span></td><td><span>Parking slots \u0DC0\u0DBD\u0DA7 \u0DC0\u0DA9\u0DCF forklifts/robots, \u0DC4\u0DDD cart stand slots \u0DC0\u0DBD\u0DA7 \u0DC0\u0DA9\u0DCF carts. \u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB\u0DDA \u0DB0\u0DCF\u0DBB\u0DD2\u0DAD\u0DCF\u0DC0 \u0D87\u0DAD.</span></td></tr>
<tr><td><span>\u0D85\u0D9A\u0DD4\u0DBB\u0DD4 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DB4\u0DD9\u0DB1\u0DDA.</span></td><td><span>Google Sans install \u0D9A\u0DBB \u0D87\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA \u0D91\u0DBA; \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA Google Fonts \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA Google Sans Flex load \u0DC0\u0DDA. <code>loadFont:false</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0D91\u0DBA \u0DB1\u0DC0\u0DAD\u0DCA\u0DC0\u0DBA\u0DD2.</span></td></tr></table>
<div class="warn"><span><b>Package \u0D91\u0D9A \u0DB1\u0DDC\u0D9A\u0DBB\u0DB1 \u0DAF\u0DDA (\u0DAF\u0DD0\u0DB1\u0D9C\u0DB1\u0DCA\u0DB1):</b><ul><li>\u0DC0\u0DD2\u0DC1\u0DDA\u0DC2\u0DD2\u0DAD WMS / ERP \u0D91\u0D9A\u0D9A\u0DA7 \u0DC3\u0DD6\u0DAF\u0DCF\u0DB1\u0DB8\u0DCA \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0\u0D9A\u0DBA\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD. \u0D94\u0DB6\u0DDA \u0D91\u0D9A HTTP API \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA ("What data to pass (2)" \u0D9A\u0DDC\u0DA7\u0DC3) \u0DC3\u0DB8\u0DCA\u0DB6\u0DB1\u0DCA\u0DB0 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, \u0DB1\u0DD0\u0DAD\u0DC4\u0DDC\u0DAD\u0DCA endpoints \u0DAD\u0DD4\u0DB1 \u0D94\u0DB6\u0DB8 \u0DC3\u0DCF\u0DAF\u0DB1\u0DCA\u0DB1 (\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B).</li><li>\u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DCF\u0DC0 \u0DBA\u0DB1\u0DD4 API key \u0D91\u0D9A\u0D9A\u0DCA, rate limit \u0D91\u0D9A\u0D9A\u0DCA \u0DC3\u0DC4 CORS \u0DC3\u0DD0\u0D9A\u0DC3\u0DD4\u0DB8\u0D9A\u0DD2. \u0DB4\u0DBB\u0DD2\u0DC1\u0DD3\u0DBD\u0D9A \u0D9C\u0DD2\u0DAB\u0DD4\u0DB8\u0DCA \u0DC4\u0DDD \u0DB7\u0DD6\u0DB8\u0DD2\u0D9A\u0DCF \u0DB1\u0DD0\u0DAD; \u0D94\u0DB6 \u0DB1\u0DDC\u0DC0\u0DB1 \u0D85\u0DBA\u0DA7 server \u0D91\u0D9A\u0DA7 \u0DC5\u0D9F\u0DCF\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A\u0DD2 \u0DB1\u0DB8\u0DCA \u0D91\u0DBA \u0D94\u0DB6\u0DDA\u0DB8 login / reverse proxy \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3 \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1.</li><li>\u0D91\u0D9A warehouse object \u0D91\u0D9A\u0D9A\u0DCA \u0D91\u0D9A\u0DCA \u0DAD\u0DA7\u0DCA\u0DA7\u0DD4\u0DC0\u0D9A\u0DD2. \u0DAD\u0DA7\u0DCA\u0DA7\u0DD4 \u0D9A\u0DD2\u0DC4\u0DD2\u0DB4\u0DBA\u0D9A\u0DCA \u0DBA\u0DB1\u0DD4 warehouse objects \u0D9A\u0DD2\u0DC4\u0DD2\u0DB4\u0DBA\u0D9A\u0DD2 (menu \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB8\u0DCF\u0DBB\u0DD4 \u0DC0\u0DDA); 3D, rack \u0DB4\u0DD0\u0DAD\u0DD2 \u0DAF\u0DBB\u0DCA\u0DC1\u0DB1\u0DBA, inbound put-away \u0D9C\u0DBD\u0DB1\u0DBA \u0DB1\u0DD0\u0DAD.</li><li>\u0D89\u0DAD\u0DD2\u0DC4\u0DCF\u0DC3\u0DBA \u0DC4\u0DDD replay \u0DB1\u0DD0\u0DAD (\u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DBB\u0DCA\u0DC1\u0DB1\u0DBA \u0DC3\u0DC4 <code>/api/report</code> \u0DC3\u0DCF\u0DBB\u0DCF\u0D82\u0DC1\u0DBA \u0DB4\u0DB8\u0DAB\u0DD2).</li><li>\u0D85\u0DB1\u0DD4\u0D9A\u0DBB\u0DAB\u0DBA \u0D85\u0DC4\u0DB9\u0DD4 \u0DB1\u0DD2\u0DC3\u0DCF <code>check:live</code> \u0DC3\u0D82\u0D9B\u0DCA\u200D\u0DBA\u0DCF \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA\u0DD9\u0DB1\u0DCA \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA\u0DA7 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DDA; junction \u0D91\u0D9A\u0D9A \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB \u0D9A\u0DD2\u0DC4\u0DD2\u0DB4\u0DBA\u0D9A\u0DCA \u0DB6\u0DBD\u0DCF \u0DC3\u0DD2\u0DA7\u0DD3\u0DB8 \u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA\u0DBA\u0DD2. W1 (\u0DC0\u0DD2\u0DC1\u0DCF\u0DBD\u0DAD\u0DB8 hall \u0D91\u0D9A) \u0DC0\u0DA9\u0DCF\u0DAD\u0DCA\u0DB8 \u0D9A\u0DCF\u0DBB\u0DCA\u0DBA\u0DB6\u0DC4\u0DD4\u0DBD, \u0D85\u0DA9\u0DD4\u0DB8 throughput \u0DC3\u0DC4\u0DD2\u0DAD \u0D91\u0D9A\u0DBA\u0DD2.</li><li>Dark \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC0\u0DBB\u0DCA\u0DAB filter \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DC3\u0DCF\u0DAF\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF rack \u0DC0\u0DBB\u0DCA\u0DAB \u0DA7\u0DD2\u0D9A\u0D9A\u0DCA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DB4\u0DD9\u0DB1\u0DDA.</li><li>\u0DC3\u0DD2\u0D82\u0DC4\u0DBD \u0DB4\u0DCF\u0DA8\u0DBA \u0DC3\u0DD2\u0D82\u0DC4\u0DBD \u0DC3\u0D82\u0DC3\u0DCA\u0D9A\u0DCF\u0DBB\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4 \u0DC0\u0DD2\u0DC3\u0DD2\u0DB1\u0DCA proof-read \u0D9A\u0DBB \u0DB1\u0DD0\u0DAD. Laravel \u0DC3\u0DC4 Flutter \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB (\u0DC3\u0DC4 Blazor WebAssembly) framework \u0DBD\u0DDA\u0D9B\u0DB1 \u0D85\u0DB1\u0DD4\u0DC0 \u0DBD\u0DD2\u0DBA\u0DD6 \u0D92\u0DC0\u0DCF \u0DB8\u0DD2\u0DC3 \u0DB8\u0DD9\u0DC4\u0DD2 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DB1\u0DDC\u0D9A\u0DC5 \u0D92\u0DC0\u0DCF\u0DBA; React, Razor Pages, Blazor Server, C# \u0DC3\u0DC4 Python \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5\u0DCF.</li></ul></span></div>
`}},credits:{id:"credits",cat:"operate",title:{en:"Icons and licence",si:"Icons \u0DC3\u0DC4 \u0DB6\u0DBD\u0DB4\u0DAD\u0DCA\u200D\u0DBB\u0DBA"},html:{en:`

<p>Icons: <a href="https://hugeicons.com" target="_blank" rel="noopener">Hugeicons</a> free set (<code>@hugeicons/core-free-icons</code>, MIT), bundled in <code>src/icons.js</code>. The chevron, tick, sun and moon icons were added by hand in the same style. The package itself is private (<code>UNLICENSED</code>).</p>

`,si:`


<p>Icons: <a href="https://hugeicons.com" target="_blank" rel="noopener">Hugeicons</a> \u0DB1\u0DDC\u0DB8\u0DD2\u0DBD\u0DDA set \u0D91\u0D9A (<code>@hugeicons/core-free-icons</code>, MIT), <code>src/icons.js</code> \u0DC4\u0DD2 \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA. Chevron, tick, \u0DC3\u0DD6\u0DBB\u0DCA\u0DBA \u0DC3\u0DC4 \u0DC3\u0DB3 icons \u0D91\u0DB8 \u0DC0\u0DD2\u0DBD\u0DCF\u0DC3\u0DBA\u0DD9\u0DB1\u0DCA\u0DB8 \u0D85\u0DAD\u0DD2\u0DB1\u0DCA \u0D91\u0D9A\u0DCA \u0D9A\u0DC5 \u0D92\u0DC0\u0DCF\u0DBA. Package \u0D91\u0D9A \u0DB4\u0DD4\u0DAF\u0DCA\u0D9C\u0DBD\u0DD2\u0D9A (<code>UNLICENSED</code>).</p>
`}},navigation:{id:"navigation",cat:"features",title:{en:"Route line, next pick, batches and drive mode",si:"Route line, \u0D8A\u0DC5\u0D9F pick \u0D91\u0D9A, batches \u0DC3\u0DC4 drive mode"},html:{en:`

<p>Click a <b>forklift, robot or employee</b> on the map. The map draws its <b>route line</b> (blue, like Google Maps) with numbered stops for the items it will pick, and a card shows the <b>next pick</b>, how many come after it, the distance and the time. Press <b>Drive</b> and the camera follows the marker while the <b>map turns</b> so that the marker always drives "up", just like navigation in Google Maps.</p>

<svg class="dg" viewBox="0 0 900 300" role="img" aria-label="Drive mode">
<rect class="bg" x="10" y="14" width="400" height="272" rx="6"/><text class="b" x="24" y="38" data-en="Normal map (north is up)" data-si="\u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 (\u0D8B\u0DAD\u0DD4\u0DBB \u0D89\u0DC4\u0DC5\u0DA7)"></text>
<rect class="bb" x="60" y="70" width="130" height="50" rx="3"/><rect class="bb" x="230" y="190" width="130" height="50" rx="3"/>
<path d="M100 160H320V215" stroke="#4285f4" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="320" cy="215" r="10" fill="#ea4335"/><text class="cnt" x="320" y="219">1</text>
<rect x="86" y="148" width="28" height="24" rx="4" fill="#2b3a52"/><path d="M122 160H146" stroke="var(--ink)" stroke-width="2" marker-end="url(#arw)"/><text class="sm" x="62" y="190" data-en="heading 90\xB0 (right)" data-si="\u0DAF\u0DD2\u0DC1\u0DCF\u0DC0 90\xB0 (\u0DAF\u0D9A\u0DD4\u0DAB\u0DA7)"></text>
<rect class="gg" x="490" y="14" width="400" height="272" rx="6"/><text class="b" x="504" y="38" data-en="Drive mode (map turned, marker always up)" data-si="Drive mode (\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC4\u0DD0\u0DBB\u0DD3, marker \u0D91\u0D9A \u0DC3\u0DD0\u0DB8\u0DC0\u0DD2\u0DA7\u0DB8 \u0D89\u0DC4\u0DC5\u0DA7)"></text>
<rect class="bb" x="540" y="120" width="56" height="140" rx="3"/><rect class="bb" x="790" y="52" width="56" height="130" rx="3"/>
<path d="M690 190V100H800" stroke="#4285f4" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="800" cy="100" r="10" fill="#ea4335"/><text class="cnt" x="800" y="104">1</text>
<rect x="676" y="178" width="28" height="24" rx="4" fill="#2b3a52"/><path d="M690 172V140" stroke="var(--ink)" stroke-width="2" marker-end="url(#arw)"/>
<text class="sm" x="504" y="270" data-en="the camera stays on the marker; labels stay upright" data-si="camera \u0D91\u0D9A marker \u0D91\u0D9A \u0DB8\u0DAD \u0DB4\u0DC0\u0DAD\u0DD3; \u0DBD\u0DDA\u0DB6\u0DBD\u0DCA \u0D9A\u0DD9\u0DBD\u0DD2\u0DB1\u0DCA\u0DB8 \u0DB4\u0DC0\u0DAD\u0DD3"></text>
<path class="ar" d="M414 150H486"/>
</svg>
<h3><span>What you can do</span></h3>
<ul><li><b>Click a marker:</b> route line, numbered stops, and the card (next pick, items after it, distance, time). Click empty map or press <code>Esc</code> to close.</li><li><b>Hover a marker:</b> the tooltip also shows <b>Next pick</b>, <b>Where</b>, <b>Then</b> (rest of the batch), <b>Arrives in</b> and <b>Carrying</b>.</li><li><b>Drive:</b> follow the marker in 3D; the map turns to its heading; the direction, traffic and side cards and the voice come with it (see below). <code>+</code> / <code>-</code> (or the zoom buttons) change how much you see (default 40 m across); dragging the map, <code>Esc</code> or "Exit drive" leaves drive mode.</li></ul>

<h3><span>Enable it for everyone, or one kind at a time</span></h3>
<p>Two options decide who gets what. Each takes <code>true</code> (everyone), <code>false</code> (nobody), one kind (<code>'employee'</code>, <code>'forklift'</code> or <code>'robot'</code>) or a <b>list</b> of kinds (any two, or all three). Both can differ: for example employees get a route line but only forklifts can be driven.</p>

<table><tr><th><span>Option</span></th><th><span>Default</span></th><th><span>Meaning</span></th></tr>
<tr><td><code>routeLine</code></td><td><code>true</code></td><td><span>Who gets a route line (and a card) when clicked.</span></td></tr>
<tr><td><code>drive</code></td><td><code>true</code></td><td><span>Who can be followed in drive mode (the Drive button and <code>map.drive()</code>).</span></td></tr>
<tr><td><code>driveViewM</code></td><td><code>40</code></td><td><span>Metres across the screen in drive mode.</span></td></tr>
<tr><td><code>show.routeLine</code>, <code>show.navCard</code>, <code>show.driveCards</code>, <code>show.employeeCard</code>, <code>show.voiceButton</code>, <code>show.tipNextPick</code></td><td><code>true</code></td><td><span>Show / hide the line, the card, and the "Next pick" rows of the tooltip (the usual show variables).</span></td></tr></table>
<pre data-lang="js" data-file="navigation.js"><code>WarehouseMap.mount(el, {
  baseUrl: 'http://127.0.0.1:5173',
  routeLine: true,                         // everyone gets a route line when clicked
  drive: ['employee', 'robot'],            // only employees and robots can be driven (any two kinds)
  driveViewM: 30                           // closer view in drive mode
}).then(map => {
  map.setNavigation({ drive: 'forklift' });          // forklifts only, changed at run time
  map.setNavigation({ routeLine: false });           // nobody gets a line any more
  map.setNavigation({ routeLine: 'robot', drive: false });

  map.select('FL-03');                     // select by code or id (the same as a click)
  map.drive('FL-03');                      // start drive mode on it
  map.stopDrive(); map.clearSelection();

  map.on('select', row => console.log(row && row.next));   // the clicked entity (or null)
  map.on('drive', on => console.log('driving', on));
});</code></pre>
<pre data-lang="js" data-file="App.tsx"><code>&lt;WarehouseView baseUrl="http://127.0.0.1:5173" routeLine="forklift" drive={['forklift', 'robot']}
  onSelect={row =&gt; console.log(row?.next)} onDrive={on =&gt; console.log(on)} /&gt;</code></pre>
<h3><span>Batch picking: more than one item per trip</span></h3>
<p>A picker no longer walks to one bay and back. When an order is assigned, the same picker also takes up to <b>2 more pending orders that are close by</b> (and that this kind of picker may take). It collects them one after the other, then delivers all of them together. The map shows this as <b>stops 1, 2, 3</b> on the route line and in the card ("1 of 3", "then 2 more"). While it carries items, the tooltip says <b>Carrying</b>.</p>

<table><tr><th><code>data/rules.json</code></th><th><span>Meaning</span></th></tr>
<tr><td><code>picking.batch.use</code> / <code>maxItems</code></td><td><span>Batches on or off; items per trip (default 3). <code>maxItems: 1</code> = one order at a time.</span></td></tr>
<tr><td><code>picking.batch.maxDistanceM</code></td><td><span>How close (along the roads) the next order must be to the one before it (default 30 m).</span></td></tr>
<tr><td><code>picking.autoPicks.cluster</code>, <code>clusterChance</code></td><td><span>The sample orders come in small waves of up to 3 orders close together, so batches happen (half of the time).</span></td></tr>
<tr><td><code>picking.routes.include</code>, <code>maxPoints</code></td><td><span>The snapshot carries the route line of every moving entity (up to 60 points). Switch it off to make the stream smaller.</span></td></tr></table>
<h3><span>The data behind it (for your own backend)</span></h3>
<p>These optional fields of a vehicle / worker row make it work. The package server sends them; if you build your own backend (Option B or <code>POST /api/live</code>) you may send them too. Without them the marker can still be clicked, and drive mode works from the direction the marker really moves.</p>

<div class="scroll"><table><tr><th>Field</th><th><span>Meaning</span></th></tr>
<tr><td><code>heading</code></td><td><span>Direction of travel in degrees: <b>0 = up, 90 = right, 180 = down, 270 = left</b>. From a movement (dx, dy): <code>(atan2(dx, -dy) in degrees + 360) % 360</code>.</span></td></tr>
<tr><td><code>next</code></td><td><code>{ id, sku, item, qty, location, x, y, status }</code> <span>the next item to pick (x, y = the bay centre in metres).</span></td></tr>
<tr><td><code>queue</code></td><td><span>The picks after <code>next</code>, same shape (the rest of the batch).</span></td></tr>
<tr><td><code>batch</code>, <code>order</code></td><td><span><code>batch: { no, size, done }</code> (the batch of this unit) and the order number; <code>next.orderNo</code> / <code>next.batchNo</code> on each pick. See "Order numbers and batch numbers".</span></td></tr>
<tr><td><code>name</code>, <code>role</code>, <code>shift</code>, <code>phone</code></td><td><span>Employee details shown in the tooltip, the card and the drive side card. Optional.</span></td></tr>
<tr><td><code>carrying</code></td><td><span>Number of items already collected.</span></td></tr>
<tr><td><code>route</code></td><td><span>The line to draw: <code>[[x, y], [x, y], ...]</code> in metres, starting at the marker.</span></td></tr>
<tr><td><code>distanceM</code>, <code>etaSeconds</code></td><td><span>Length of the route to the next stop and the time it takes.</span></td></tr></table></div>
<h3><span>Google-style drive mode: 3D, direction cards, voice</span></h3>
<p>Press <b>Drive</b> and the map follows the unit in <b>3D</b> (the camera is tilted, the far side fades into haze) and turns so that it always drives up. Four cards appear, like in a navigation app:</p>

<div class="scroll"><table><tr><th><span>Card</span></th><th><span>What it shows</span></th></tr>
<tr><td><b><span>Top (dark)</span></b></td><td><span>An <b>arrow</b> for the next manoeuvre (straight, gently left / right, left / right, sharply, U-turn, flag when you arrive), the <b>distance</b> to it ("60 m"), the instruction ("Turn gently to the left"), the item it is for, and the items after it.</span></td></tr>
<tr><td><b><span>Bottom</span></b></td><td><span><b>Arrival</b> time, time left (seconds or minutes) and distance left (m or km), with a progress bar from the start to the flag.</span></td></tr>
<tr><td><b><span>Side (left)</span></b></td><td><span>Who is driving: an employee (name, number, role, shift, <b>mobile number</b>, cart) or, for a forklift, the forklift and its <b>driver</b> with the same details. A robot shows model, battery and state.</span></td></tr>
<tr><td><b><span>Round buttons (right)</span></b></td><td><span>Exit, <b>voice on / off</b>, zoom in and out.</span></td></tr></table></div>
<p><b>Voice:</b> when Drive starts the map says "Navigation started. Next pick: Rice, quantity 6, at T1 R01 BY002." Then "In 60 metres, turn left." and "Turn left." near the corner, "You have arrived. Pick Rice, quantity 6." at the bin, and "Picked. Next pick: ..." for the next item. It uses the browser's speech (no files, no internet), starts after the user presses Drive, and can be muted with the speaker button.</p>

<pre data-lang="js"><code>WarehouseMap.mount(el, {
  routeLine: true,                       // who gets a route line: true | false | 'employee' | 'forklift' | 'robot' | a list
  drive: ['forklift', 'robot'],          // who can be driven (same values)
  driveTilt: 50,                         // 3D tilt in degrees, 0 = flat map
  voice: true,                           // spoken directions (the user can still mute them)
  voiceLang: 'en-US'                     // language of the voice
});
map.setNavigation({ driveTilt: 0, voice: false });                           // change it later
map.setShow({ driveCards: false, employeeCard: false, voiceButton: false });   // hide parts</code></pre>
<p>The route line is 6 px wide with a white 3 px border on each side. It has a <b>green start point</b> (where this leg began), numbered stops and a red <b>flag</b> at the last stop. New show variables: <code>driveCards</code> (top and bottom cards), <code>employeeCard</code> (side card), <code>voiceButton</code> (51 show variables in all).</p>

<h3><span>Your backend decides who picks (assign and picked)</span></h3>
<p>When your own system runs the orders (units sent with <code>POST /api/live</code>), tell the map who gets which item and when it was collected. The unit then shows the <b>next pick</b> (tooltip, card, route line, drive mode) and moves on to its next item by itself:</p>

<pre data-lang="http"><code>POST /api/live          { "warehouse": "W1", "workers": [ { "id": "E7", "x": 12, "y": 9, "name": "Nimal P.", "role": "Picker", "shift": "A", "phone": "+94 77 123 4567" } ] }
POST /api/picks         { "warehouse": "W1", "sku": "ITM-004", "qty": 2 }                    // creates the picks (201 { tasks: [ { id: "PK-0001", ... } ] })
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0001", "entityId": "E7" }            // E7 gets PK-0001; assign more and they form its queue
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0002", "entityId": "E7" }
POST /api/picks/picked  { "warehouse": "W1", "id": "PK-0001", "entityId": "E7" }            // taken out of the bin (stock goes down); E7 now goes to PK-0002
POST /api/picks/picked  { "warehouse": "W1", "id": "PK-0002", "entityId": "E7", "done": true } // last item: E7 is free again; "done" closes the order</code></pre>
<p>Answers: <code>assign</code> gives <code>{ id, entityId, next, queue }</code>; <code>picked</code> gives <code>{ id, status, entityId, next, queue }</code> where <code>next</code> is the id the unit goes to now (<code>null</code> when it is free). Errors: 404 unknown pick or unit, 409 if the pick was already picked, or the unit belongs to the built-in simulator. The same unit can be reassigned (the pick moves from its old queue). The route line goes from the unit to each item through the aisles in the order of the queue.</p>

<h3><span>Order numbers and batch numbers</span></h3>
<p>Every pick has an <b>order number</b> (<code>orderNo</code>, for example <code>ORD-1001</code>; all picks created by one request share it). When a unit takes <b>more than one pick</b> in one trip they form a <b>batch</b> with its own number (<code>BT-0007</code>). The map shows them for each employee, forklift and robot: in the tooltip (<b>Batch BT-0007 \xB7 2 of 3</b>, <b>Order ORD-1001</b>), as a chip on the click card and the pick card ("Pick 2 of 3 \xB7 order ORD-1001"), on the drive card ("Batch BT-0007 \xB7 2 of 3 \xB7 Then ...") and in the <code>picked</code> package (<code>orderNo</code>, <code>batchNo</code>). A unit with a single pick has no batch number. Hide all of it with <code>show.batchNumbers: false</code>.</p>

<p><b>Passing them with your live data.</b> Give the order number when you create the picks, and the batch is made for you as soon as you assign a second pick to the same unit (or give your own number with <code>batch</code>). The unit's row then carries <code>batch</code> and every pick in <code>next</code> / <code>queue</code> carries <code>orderNo</code> and <code>batchNo</code>.</p>

<pre data-lang="http"><code>POST /api/picks         { "warehouse": "W1", "sku": "ITM-004", "qty": 2, "order": "ORD-7731" }       // every pick of this request: orderNo "ORD-7731"
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0001", "entityId": "E7" }                    // 1 item: no batch number yet
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0002", "entityId": "E7" }                    // 2 items: batch "BT-0012" is made   -> { orderNo, batchNo, next, queue }
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0003", "entityId": "E7", "batch": "WAVE-42" } // or give your own batch number

// a row you push yourself can also say it directly (shown even without picks)
POST /api/live { "warehouse": "W1", "workers": [ { "id": "E7", "x": 12, "y": 9, "order": "ORD-7731", "batch": "WAVE-42", "batchSize": 3 } ] }

// what the map reads back
{ "id": "E7", ..., "order": "ORD-7731", "batch": { "no": "BT-0012", "size": 2, "done": 1 },
  "next": { "id": "PK-0002", "orderNo": "ORD-7731", "batchNo": "BT-0012", "item": "Tea", "qty": 2, ... } }</code></pre>
<p>The simulator makes the numbers itself: <code>ORD-1001</code>, <code>ORD-1002</code> ... for orders and <code>BT-0001</code>, <code>BT-0002</code> ... for every batch of two or three nearby picks. The <code>picked</code> event and the <code>/api/picks/picked</code> answer keep the same numbers.</p>

<h3><span>Employee details and mobile numbers</span></h3>
<p>Every employee has an optional <code>phone</code>. It shows in the tooltip ("Mobile"), in the click card and in the drive side card (tap to call on a phone). A forklift shows its driver's name, number, role, shift and mobile. The sample employees have made-up numbers; set real ones either way:</p>

<pre data-lang="http"><code>POST /api/identity  { "code": "EMP-003", "phone": "+94 77 999 8888" }                // name and phone can be sent together or alone
POST /api/live      { "workers": [ { "id": "E7", "x": 12, "y": 9, "name": "Nimal P.", "role": "Picker", "shift": "A", "phone": "+94 77 123 4567", "heading": 90 } ] }</code></pre>
<div class="note"><span><b>Why a unit used to "jump" to the other road after a pick:</b> the marker stands on the right or left lane of the road depending on its direction. When the direction reversed (it collected the item and turned back), the sideways offset changed in one step, so the marker slid to the other lane at once. The server now moves it across gradually (1.3 m per second), like a lane change. A 40-sample test checks that no unit moves more than 3.2 m between two samples.</span></div>
<h3><span>Screens for the manager, the employee, the forklift driver and the robot</span></h3>
<p>One option, <code>view</code>, gives the right screen for each person. The <b>manager</b> view is the full map (everything on, click a unit to see its card). The other three are the screen of <b>one unit</b>: you pass <code>unit</code> (its id, its code, or the code of the employee who drives a forklift) and the map selects it, switches on drive mode, shows the pick card and hides the header, legend and buttons.</p>

<pre data-lang="js"><code>// manager screen
WarehouseMap.mount(el, { baseUrl, view: 'manager' });

// the employee's phone: follows EMP-007, drive mode on, pick card on
WarehouseMap.mount(el, { baseUrl, view: 'employee', unit: 'EMP-007', apiKey: 'change-me' });

// the forklift driver's screen: pass the forklift id or the driver's employee code
WarehouseMap.mount(el, { baseUrl, view: 'forklift', unit: 'FL-05' });

// the robot's screen, with voice off
WarehouseMap.mount(el, { baseUrl, view: 'robot', unit: 'RB-01', voice: false });

// later, without remounting
map.setNavigation({ unit: 'EMP-012', autoDrive: true, pickCard: ['employee', 'forklift'] });</code></pre>
<h3><span>The pick card and the Picked button</span></h3>
<p>When a unit has a next pick, the <b>pick card</b> shows the item and quantity, the bin (place and distance), what comes after it and a black <b>Picked</b> button with a timer. Turn it on with <code>pickCard: true</code> (or one kind, or a list; it is on in the employee, forklift and robot views). The click card (name, status, mobile, distance) uses the same design, and the Drive button sits next to Picked.</p>

<p>Pressing <b>Picked</b> does two things: it raises the <code>picked</code> event with the package, and it posts it to your backend (<code>POST /api/picks/picked</code> with the warehouse, pick id and unit; the API key is sent if you pass <code>apiKey</code> or <code>headers</code>). The answer comes back as the <code>pickresult</code> event, and the unit then shows its next item.</p>

<pre data-lang="js"><code>map.on('picked', pack => console.log(pack));
// { id: 'PK-0001', sku: 'ITM-004', item: 'Tea', qty: 6, location: 'W1-R03-BY012', warehouse: 'W1',
//   entityId: 'E7', kind: 'employee', code: 'EMP-007', name: 'Nimal P.', at: '2026-12-19T10:22:31.000Z' }
map.on('pickresult', res => console.log(res.ok, res.status, res.json));   // res.json = { id, status, entityId, next, queue }

// React
&lt;WarehouseView baseUrl={url} view="employee" unit="EMP-007" onPicked={p => ...} onPickResult={r => ...} /&gt;

// only tell my own code, do not post to the package server
WarehouseMap.mount(el, { baseUrl, view: 'employee', unit: 'EMP-007', pickPost: false });</code></pre>
<h3><span>Traffic ahead, badges and the stats card</span></h3>
<p><b>Traffic:</b> in drive mode the map looks 14 m ahead along the heading. If a vehicle is in the same lane (not on the oncoming lane) a small <b>traffic card</b> under the top card turns amber and says <b>"Slow down - Forklift ahead \xB7 8 m"</b>, and the voice says it once every 12 seconds per vehicle. <b>An employee near an employee never triggers it</b>: it appears when a forklift or robot is ahead of an employee, or when an employee (or another vehicle) is ahead of a forklift or robot. When nothing is ahead the same card is green and says <b>"Road clear"</b>. Hide it with <code>show.trafficWarning: false</code>.</p>

<p><b>Badges:</b> any row may carry <code>badge: "PICKER"</code> or <code>badge: { "text": "VIP", "color": "#188038" }</code> (14 characters, hex colour). It is drawn above the marker; <code>show.badges: false</code> hides all. For your own forklifts send the driver too: <code>operator: { code, name, role, shift, phone }</code>. Robots can send <code>battery</code>, <code>mode</code>, <code>model</code>.</p>

<pre data-lang="http"><code>POST /api/live { "warehouse": "W1",
  "vehicles": [ { "id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "heading": 90, "badge": { "text": "VIP", "color": "#188038" },
                  "operator": { "code": "EMP-900", "name": "Kamal Perera", "role": "Forklift driver", "shift": "A", "phone": "+94 77 555 0000" } },
                { "id": "RB-9", "type": "agv", "x": 20, "y": 9, "battery": 76, "mode": "auto", "badge": "AGV" } ],
  "workers":  [ { "id": "E7", "x": 12, "y": 9, "name": "Nimal P.", "role": "Picker", "phone": "+94 77 123 4567", "badge": "PICKER" } ] }</code></pre>
<p><b>The stats card</b> (arrival time, minutes / seconds, distance, progress bar) is now <b>off by default</b>. Turn it on with <code>show.driveStats: true</code>. Note: <code>driveStats</code> is the only show variable that is <code>false</code> by default.</p>

<h3><span>Spoken directions: a woman or a man voice</span></h3>
<p>Browsers only allow speech after the person has tapped or clicked the page once. Until then the first sentence waits, the top card says <b>"Tap anywhere to turn the voice on"</b>, and the first tap speaks the waiting sentence. After that every direction is spoken: "Navigation started. Next pick: ...", "In 60 metres, turn left.", "Turn left.", "Slow down. Forklift ahead.", "You have arrived. Pick Tea, quantity 6." The round buttons on the right switch the voice on or off and between <b>woman and man</b>. The voice comes from the voices installed on the device (Windows, Android, iPhone and Chrome all have a woman and a man voice in English); if a device has only one, the same voice is used with a higher or lower pitch.</p>

<p><b>The first arrangement comes from the warehouse settings.</b> <code>data/server.json</code> has a <code>ui</code> section that every map gets when it starts, and <code>uiByWarehouse</code> to change it for one warehouse. A page can still choose its own by passing the option.</p>

<pre data-lang="json"><code>"ui": { "voice": true, "voiceGender": "female", "voiceLang": "en-US", "driveCamera": "perspective", "driveTilt": 50 },
"uiByWarehouse": { "W2": { "voiceGender": "male" } }</code></pre>
<pre data-lang="js"><code>WarehouseMap.mount(el, { baseUrl, view: 'employee', unit: 'EMP-007', voiceGender: 'male', voiceLang: 'en-GB' });   // this page: a man, British English
map.setNavigation({ voiceGender: 'female', voiceName: 'Microsoft Zira' });                                       // an exact voice of the device
map.on('voice', v => console.log(v.on, v.gender));</code></pre>
<h3><span>3D camera that stays sharp</span></h3>
<p>The map follows with a real <b>perspective camera</b> (tilt 50 degrees), the ground around the building is grey like a map, and the far side fades into haze, so there is no white gap. The camera keeps the unit in the lower part of the screen, or near the middle when the pick card is on screen. If a very old screen shows the map soft, use <code>driveCamera: 'oblique'</code>: the tilt is then a plain 2D squash that is always razor sharp (no perspective). <code>driveTilt: 0</code> gives the flat map.</p>

<pre data-lang="js"><code>map.setNavigation({ driveCamera: 'oblique', driveTilt: 45 });
map.setShow({ driveStats: true, pickCard: true, trafficWarning: true, badges: true });</code></pre>
<table><tr><th><span>Option / variable</span></th><th><span>Default</span></th><th><span>What it does</span></th></tr>
<tr><td><code>view</code></td><td><code>'manager'</code></td><td>'manager' | 'employee' | 'forklift' | 'robot'</td></tr>
<tr><td><code>unit</code>, <code>autoDrive</code></td><td>-, <code>true</code> (views)</td><td><span>Which unit the screen follows; start drive mode on it.</span></td></tr>
<tr><td><code>pickCard</code></td><td><code>false</code>, <code>true</code> (views)</td><td><span>Who gets the pick card: true, false, a kind or a list.</span></td></tr>
<tr><td><code>pickPost</code>, <code>apiKey</code>, <code>headers</code></td><td><code>true</code></td><td><span>Picked posts to <code>/api/picks/picked</code>; false = event only.</span></td></tr>
<tr><td><code>voice</code>, <code>voiceGender</code>, <code>voiceLang</code>, <code>voiceName</code></td><td><code>true</code>, <code>'female'</code>, <code>'en-US'</code></td><td><span>Spoken directions, woman or man, language, exact device voice. Defaults come from <code>ui</code> in <code>data/server.json</code>.</span></td></tr>
<tr><td><code>driveCamera</code>, <code>driveTilt</code></td><td><code>'perspective'</code>, <code>50</code></td><td><span>3D camera type and tilt.</span></td></tr>
<tr><td><code>show.driveStats</code></td><td><code>false</code></td><td><span>Arrival / time / distance card.</span></td></tr>
<tr><td><code>show.pickCard</code>, <code>trafficWarning</code>, <code>badges</code>, <code>batchNumbers</code></td><td><code>true</code></td><td><span>Hide the pick card, the slow-down warning, the badges, or the batch / order numbers.</span></td></tr></table>
<div class="note"><span>Tested in a real browser (60 checks in <code>viewer/selftest.html</code>), and with two backends that are not the package server (plain Node.js and Python), which send only <code>heading</code> and <code>route</code>.</span></div>
`,si:`


<p><b>Forklift, robot \u0DC4\u0DDD \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4</b> \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DDA click \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D94\u0DC4\u0DD4\u0D9C\u0DDA <b>route line</b> (\u0DB1\u0DD2\u0DBD\u0DCA, Google Maps \u0DC0\u0D9C\u0DDA) pick \u0D9A\u0DBB\u0DB1 items \u0DC3\u0DB3\u0DC4\u0DCF \u0D85\u0D82\u0D9A \u0DAF\u0DD0\u0DB8\u0DD6 \u0DB1\u0DD0\u0DC0\u0DAD\u0DD4\u0DB8\u0DCA \u0DC3\u0DB8\u0D9F \u0D85\u0DB3\u0DD2\u0DBA\u0DD2, \u0DC3\u0DC4 \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0D9A\u0DCA <b>\u0D8A\u0DC5\u0D9F pick \u0D91\u0D9A</b>, \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0D9A\u0DD3\u0DBA\u0D9A\u0DCA \u0DAD\u0DD2\u0DBA\u0DD9\u0DB1\u0DC0\u0DCF\u0DAF, \u0DAF\u0DD4\u0DBB \u0DC3\u0DC4 \u0D9A\u0DCF\u0DBD\u0DBA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2. <b>Drive</b> \u0D94\u0DB6\u0DB1\u0DCA\u0DB1: camera \u0D91\u0D9A marker \u0D91\u0D9A \u0DB4\u0DC3\u0DD4\u0DB4\u0DC3 \u0DBA\u0DBA\u0DD2, \u0DC3\u0DC4 marker \u0D91\u0D9A \u0DC3\u0DD0\u0DB8\u0DC0\u0DD2\u0DA7\u0DB8 "\u0D89\u0DC4\u0DC5\u0DA7" \u0DBA\u0DB1 \u0DBD\u0DD9\u0DC3 <b>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC4\u0DD0\u0DBB\u0DD9\u0DBA\u0DD2</b>, \u0DC4\u0DBB\u0DD2\u0DBA\u0DA7\u0DB8 Google Maps navigation \u0DC0\u0D9C\u0DDA.</p>
<svg class="dg" viewBox="0 0 900 300" role="img" aria-label="Drive mode">
<rect class="bg" x="10" y="14" width="400" height="272" rx="6"/><text class="b" x="24" y="38" data-en="Normal map (north is up)" data-si="\u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 (\u0D8B\u0DAD\u0DD4\u0DBB \u0D89\u0DC4\u0DC5\u0DA7)"></text>
<rect class="bb" x="60" y="70" width="130" height="50" rx="3"/><rect class="bb" x="230" y="190" width="130" height="50" rx="3"/>
<path d="M100 160H320V215" stroke="#4285f4" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="320" cy="215" r="10" fill="#ea4335"/><text class="cnt" x="320" y="219">1</text>
<rect x="86" y="148" width="28" height="24" rx="4" fill="#2b3a52"/><path d="M122 160H146" stroke="var(--ink)" stroke-width="2" marker-end="url(#arw)"/><text class="sm" x="62" y="190" data-en="heading 90\xB0 (right)" data-si="\u0DAF\u0DD2\u0DC1\u0DCF\u0DC0 90\xB0 (\u0DAF\u0D9A\u0DD4\u0DAB\u0DA7)"></text>
<rect class="gg" x="490" y="14" width="400" height="272" rx="6"/><text class="b" x="504" y="38" data-en="Drive mode (map turned, marker always up)" data-si="Drive mode (\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC4\u0DD0\u0DBB\u0DD3, marker \u0D91\u0D9A \u0DC3\u0DD0\u0DB8\u0DC0\u0DD2\u0DA7\u0DB8 \u0D89\u0DC4\u0DC5\u0DA7)"></text>
<rect class="bb" x="540" y="120" width="56" height="140" rx="3"/><rect class="bb" x="790" y="52" width="56" height="130" rx="3"/>
<path d="M690 190V100H800" stroke="#4285f4" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="800" cy="100" r="10" fill="#ea4335"/><text class="cnt" x="800" y="104">1</text>
<rect x="676" y="178" width="28" height="24" rx="4" fill="#2b3a52"/><path d="M690 172V140" stroke="var(--ink)" stroke-width="2" marker-end="url(#arw)"/>
<text class="sm" x="504" y="270" data-en="the camera stays on the marker; labels stay upright" data-si="camera \u0D91\u0D9A marker \u0D91\u0D9A \u0DB8\u0DAD \u0DB4\u0DC0\u0DAD\u0DD3; \u0DBD\u0DDA\u0DB6\u0DBD\u0DCA \u0D9A\u0DD9\u0DBD\u0DD2\u0DB1\u0DCA\u0DB8 \u0DB4\u0DC0\u0DAD\u0DD3"></text>
<path class="ar" d="M414 150H486"/>
</svg>
<h3><span>\u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0DAF\u0DDA</span></h3>

<ul><li><b>Marker \u0D91\u0D9A\u0D9A\u0DCA click \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1:</b> route line, \u0D85\u0D82\u0D9A \u0DAF\u0DD0\u0DB8\u0DD6 \u0DB1\u0DD0\u0DC0\u0DAD\u0DD4\u0DB8\u0DCA, \u0DC3\u0DC4 \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD (\u0D8A\u0DC5\u0D9F pick \u0D91\u0D9A, \u0D8A\u0DA7 \u0DB4\u0DC3\u0DD4 items, \u0DAF\u0DD4\u0DBB, \u0D9A\u0DCF\u0DBD\u0DBA). \u0DC0\u0DC3\u0DB1\u0DCA\u0DB1 \u0DC4\u0DD2\u0DC3\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 click \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 \u0DC4\u0DDD <code>Esc</code> \u0D94\u0DB6\u0DB1\u0DCA\u0DB1.</li><li><b>Marker \u0D91\u0D9A \u0DB8\u0DAD hover \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1:</b> tooltip \u0D91\u0D9A\u0DDA <b>Next pick</b>, <b>Where</b>, <b>Then</b> (batch \u0D91\u0D9A\u0DDA \u0D89\u0DAD\u0DD2\u0DBB\u0DD2\u0DBA), <b>Arrives in</b> \u0DC3\u0DC4 <b>Carrying</b> \u0DAF \u0DB4\u0DD9\u0DB1\u0DDA.</li><li><b>Drive:</b> marker \u0D91\u0D9A \u0DB4\u0DC3\u0DD4\u0DB4\u0DC3 3D \u0DBD\u0DD9\u0DC3 \u0DBA\u0DB1\u0DCA\u0DB1; \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D91\u0DC4\u0DD2 \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0\u0DA7 \u0DC4\u0DD0\u0DBB\u0DDA; \u0DAF\u0DD2\u0DC1\u0DCF, traffic \u0DC3\u0DC4 \u0DB4\u0DD0\u0DAD\u0DD2 cards \u0DC3\u0DC4 \u0DC4\u0DAC \u0DAF \u0DC3\u0DB8\u0D9F \u0D91\u0DBA\u0DD2 (\u0DB4\u0DC4\u0DAD \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1). <code>+</code> / <code>-</code> (\u0DC4\u0DDD zoom \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DCA) \u0DB4\u0DD9\u0DB1\u0DD9\u0DB1 \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DBB\u0DBA\u0DD2 (\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA \u0DB4\u0DC5\u0DBD \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA 40); \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D87\u0DAF\u0DD3\u0DB8, <code>Esc</code> \u0DC4\u0DDD "Exit drive" drive mode \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DD2\u0DA7\u0DC0\u0DDA.</li></ul>
<h3><span>\u0DC3\u0DD2\u0DBA\u0DBD\u0DD4\u0DAF\u0DD9\u0DB1\u0DCF\u0DA7, \u0DC4\u0DDD \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0DCA\u0D9C\u0DBA\u0D9A\u0DA7 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0D9A\u0DCA\u200D\u0DBB\u0DD2\u0DBA\u0DCF\u0DAD\u0DCA\u0DB8\u0D9A \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8</span></h3>

<p>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4 \u0DAF\u0DD9\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0D9A\u0DCF\u0DA7\u0DAF \u0DB8\u0DDC\u0DB1\u0DC0\u0DCF\u0DAF \u0DBA\u0DB1\u0DCA\u0DB1 \u0DAD\u0DD3\u0DBB\u0DAB\u0DBA \u0DC0\u0DDA. \u0DC4\u0DD0\u0DB8 \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 <code>true</code> (\u0DC3\u0DD2\u0DBA\u0DBD\u0DD4\u0DAF\u0DD9\u0DB1\u0DCF), <code>false</code> (\u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD9\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD), \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0DCA\u0D9C\u0DBA\u0D9A\u0DCA (<code>'employee'</code>, <code>'forklift'</code> \u0DC4\u0DDD <code>'robot'</code>) \u0DC4\u0DDD \u0DC0\u0DBB\u0DCA\u0D9C <b>\u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0\u0D9A\u0DCA</b> (\u0D95\u0DB1\u0DD1\u0DB8 \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA, \u0DC4\u0DDD \u0DAD\u0DD4\u0DB1\u0DB8) \u0D9C\u0DB1\u0DD3. \u0DAF\u0DD9\u0D9A\u0DB8 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A: \u0D8B\u0DAF\u0DCF: \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA\u0DA7 route line \u0D91\u0D9A\u0D9A\u0DCA \u0DBD\u0DD0\u0DB6\u0DDA, \u0DB1\u0DB8\u0DD4\u0DAD\u0DCA forklifts \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA drive \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A.</p>
<table><tr><th><span>Option</span></th><th><span>\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA</span></th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>routeLine</code></td><td><code>true</code></td><td><span>Click \u0D9A\u0DC5 \u0DC0\u0DD2\u0DA7 \u0D9A\u0DCF\u0DA7 route line \u0D91\u0D9A\u0D9A\u0DCA (\u0DC3\u0DC4 \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0D9A\u0DCA) \u0DBD\u0DD0\u0DB6\u0DDA\u0DAF.</span></td></tr>
<tr><td><code>drive</code></td><td><code>true</code></td><td><span>Drive mode \u0D91\u0D9A\u0DDA \u0D9A\u0DCF\u0DC0 \u0DB4\u0DC3\u0DD4\u0DB4\u0DC3 \u0DBA\u0DCF \u0DC4\u0DD0\u0D9A\u0DD2\u0DAF (Drive \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8 \u0DC3\u0DC4 <code>map.drive()</code>).</span></td></tr>
<tr><td><code>driveViewM</code></td><td><code>40</code></td><td><span>Drive mode \u0DC4\u0DD2 \u0DAD\u0DD2\u0DBB\u0DBA \u0DC4\u0DBB\u0DC4\u0DCF \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA \u0D9C\u0DAB\u0DB1.</span></td></tr>
<tr><td><code>show.routeLine</code>, <code>show.navCard</code>, <code>show.driveCards</code>, <code>show.employeeCard</code>, <code>show.voiceButton</code>, <code>show.tipNextPick</code></td><td><code>true</code></td><td><span>Line \u0D91\u0D9A, \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD \u0DC3\u0DC4 tooltip \u0D91\u0D9A\u0DDA "Next pick" \u0DB4\u0DDA\u0DC5\u0DD2 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 / \u0DC3\u0D9F\u0DC0\u0DB1 (\u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA show variables).</span></td></tr></table>
<pre data-lang="js" data-file="navigation.js"><code>WarehouseMap.mount(el, {
  baseUrl: 'http://127.0.0.1:5173',
  routeLine: true,                         // everyone gets a route line when clicked
  drive: ['employee', 'robot'],            // only employees and robots can be driven (any two kinds)
  driveViewM: 30                           // closer view in drive mode
}).then(map => {
  map.setNavigation({ drive: 'forklift' });          // forklifts only, changed at run time
  map.setNavigation({ routeLine: false });           // nobody gets a line any more
  map.setNavigation({ routeLine: 'robot', drive: false });

  map.select('FL-03');                     // select by code or id (the same as a click)
  map.drive('FL-03');                      // start drive mode on it
  map.stopDrive(); map.clearSelection();

  map.on('select', row => console.log(row && row.next));   // the clicked entity (or null)
  map.on('drive', on => console.log('driving', on));
});</code></pre>
<pre data-lang="js" data-file="App.tsx"><code>&lt;WarehouseView baseUrl="http://127.0.0.1:5173" routeLine="forklift" drive={['forklift', 'robot']}
  onSelect={row =&gt; console.log(row?.next)} onDrive={on =&gt; console.log(on)} /&gt;</code></pre>
<h3><span>Batch picking: \u0D9C\u0DB8\u0DB1\u0D9A\u0DA7 item \u0D91\u0D9A\u0D9A\u0DA7 \u0DC0\u0DA9\u0DCF</span></h3>

<p>Picker \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DCA \u0DAD\u0DC0\u0DAF\u0DD4\u0DBB\u0DA7\u0DAD\u0DCA \u0D91\u0D9A\u0DCA bay \u0D91\u0D9A\u0D9A\u0DA7 \u0D9C\u0DDC\u0DC3\u0DCA \u0D86\u0DB4\u0DC3\u0DD4 \u0D91\u0DB1\u0DCA\u0DB1\u0DDA \u0DB1\u0DD0\u0DAD. \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0D9A\u0DCA \u0DB4\u0DD0\u0DC0\u0DBB\u0DD6 \u0DC0\u0DD2\u0DA7, \u0D91\u0DB8 picker \u0DB8 <b>\u0DC5\u0D9F \u0D87\u0DAD\u0DD2 \u0DAD\u0DC0\u0DAD\u0DCA pending \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA 2\u0D9A\u0DCA \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF</b> (\u0DC3\u0DC4 \u0DB8\u0DD9\u0DB8 \u0DC0\u0DBB\u0DCA\u0D9C\u0DBA\u0DDA picker \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DD4\u0DA7 \u0D9C\u0DAD \u0DC4\u0DD0\u0D9A\u0DD2) \u0D9C\u0DB1\u0DD3. \u0D92\u0DC0\u0DCF \u0D91\u0D9A\u0DD2\u0DB1\u0DCA \u0D91\u0D9A \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DBB, \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD\u0DB8 \u0D91\u0D9A\u0DC0\u0DBB \u0DB6\u0DCF\u0DBB \u0DAF\u0DD9\u0DBA\u0DD2. \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB8\u0DD9\u0DBA route line \u0D91\u0D9A\u0DDA <b>\u0DB1\u0DD0\u0DC0\u0DAD\u0DD4\u0DB8\u0DCA 1, 2, 3</b> \u0DBD\u0DD9\u0DC3\u0DAD\u0DCA \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0DDA\u0DAD\u0DCA ("3\u0DB1\u0DCA 1", "\u0DAD\u0DC0 2\u0D9A\u0DCA") \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2. \u0D94\u0DC4\u0DD4 items \u0DBB\u0DD0\u0D9C\u0DD9\u0DB1 \u0DBA\u0DB1 \u0DC0\u0DD2\u0DA7 tooltip \u0D91\u0D9A\u0DDA <b>Carrying</b> \u0DBA\u0DBA\u0DD2.</p>
<table><tr><th><code>data/rules.json</code></th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>picking.batch.use</code> / <code>maxItems</code></td><td><span>Batches on \u0DC4\u0DDD off; \u0D9C\u0DB8\u0DB1\u0D9A\u0DA7 items (\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA 3). <code>maxItems: 1</code> = \u0D91\u0D9A\u0DC0\u0DBB \u0D91\u0D9A \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0D9A\u0DCA.</span></td></tr>
<tr><td><code>picking.batch.maxDistanceM</code></td><td><span>\u0D8A\u0DC5\u0D9F \u0D87\u0DAB\u0DC0\u0DD4\u0DB8 \u0D9A\u0DBD\u0DD2\u0DB1\u0DCA \u0D91\u0D9A\u0DA7 (\u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DAF\u0DD2\u0D9C\u0DDA) \u0D9A\u0DDC\u0DAD\u0DBB\u0DB8\u0DCA \u0DC5\u0D9F \u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4\u0DAF (\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA m 30).</span></td></tr>
<tr><td><code>picking.autoPicks.cluster</code>, <code>clusterChance</code></td><td><span>Sample \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA \u0DC5\u0D9F \u0DC5\u0D9F \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA 3\u0D9A\u0DCA \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF \u0D9A\u0DD4\u0DA9\u0DCF \u0DBB\u0DD0\u0DBD\u0DCA\u0DBD\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 \u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DDA, \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF batches \u0DC3\u0DD2\u0DAF\u0DD4\u0DC0\u0DDA (\u0D85\u0DA9\u0D9A\u0DCA \u0DC0\u0DCF\u0DBB\u0DC0\u0DBD\u0DAF\u0DD3).</span></td></tr>
<tr><td><code>picking.routes.include</code>, <code>maxPoints</code></td><td><span>Snapshot \u0D91\u0D9A \u0DA0\u0DBD\u0DB1\u0DBA \u0DC0\u0DB1 \u0DC4\u0DD0\u0DB8 entity \u0D91\u0D9A\u0D9A\u0DB8 route line \u0D91\u0D9A (\u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA 60 \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF) \u0DBB\u0DD0\u0D9C\u0DD9\u0DB1 \u0DBA\u0DBA\u0DD2. Stream \u0D91\u0D9A \u0D9A\u0DD4\u0DA9\u0DCF \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 \u0D91\u0DBA off \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</span></td></tr></table>
<h3><span>\u0D92 \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3 \u0D87\u0DAD\u0DD2 \u0DAF\u0DAD\u0DCA\u0DAD (\u0D94\u0DB6\u0DDA\u0DB8 backend \u0D91\u0D9A \u0DC3\u0DB3\u0DC4\u0DCF)</span></h3>

<p>Vehicle / worker \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0DDA \u0DB8\u0DD9\u0DB8 \u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4 fields \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0D91\u0DBA \u0DC0\u0DD0\u0DA9 \u0D9A\u0DBB\u0DBA\u0DD2. Package server \u0D91\u0D9A \u0D92\u0DC0\u0DCF \u0DBA\u0DC0\u0DBA\u0DD2; \u0D94\u0DB6 \u0D94\u0DB6\u0DDA\u0DB8 backend \u0D91\u0D9A\u0D9A\u0DCA (\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4\u0DBA B \u0DC4\u0DDD <code>POST /api/live</code>) \u0DC3\u0DCF\u0DAF\u0DB1\u0DCA\u0DB1\u0DDA \u0DB1\u0DB8\u0DCA \u0D94\u0DB6\u0DA7\u0DAD\u0DCA \u0D92\u0DC0\u0DCF \u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A. \u0D92\u0DC0\u0DCF \u0DB1\u0DD0\u0DAD\u0DD2\u0DC0 \u0DC0\u0DD4\u0DC0\u0DAF marker \u0D91\u0D9A click \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A, \u0DC3\u0DC4 drive mode \u0D91\u0D9A marker \u0D91\u0D9A \u0DC3\u0DD0\u0DB6\u0DC0\u0DD2\u0DB1\u0DCA \u0DA0\u0DBD\u0DB1\u0DBA \u0DC0\u0DB1 \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0\u0DD9\u0DB1\u0DCA \u0DC0\u0DD0\u0DA9 \u0D9A\u0DBB\u0DBA\u0DD2.</p>
<div class="scroll"><table><tr><th>Field</th><th><span>\u0D85\u0DBB\u0DCA\u0DAE\u0DBA</span></th></tr>
<tr><td><code>heading</code></td><td><span>\u0D9C\u0DB8\u0DB1\u0DCA \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0 \u0D85\u0D82\u0DC1\u0D9A \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA: <b>0 = \u0D89\u0DC4\u0DC5\u0DA7, 90 = \u0DAF\u0D9A\u0DD4\u0DAB\u0DA7, 180 = \u0DB4\u0DC4\u0DC5\u0DA7, 270 = \u0DC0\u0DB8\u0DA7</b>. \u0DA0\u0DBD\u0DB1\u0DBA\u0D9A\u0DD2\u0DB1\u0DCA (dx, dy): <code>(atan2(dx, -dy) \u0D85\u0D82\u0DC1\u0D9A \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA + 360) % 360</code>.</span></td></tr>
<tr><td><code>next</code></td><td><code>{ id, sku, item, qty, location, x, y, status }</code> <span>\u0D8A\u0DC5\u0D9F\u0DA7 pick \u0D9A\u0DC5 \u0DBA\u0DD4\u0DAD\u0DD4 item \u0D91\u0D9A (x, y = bay \u0DB8\u0DD0\u0DAF \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA).</span></td></tr>
<tr><td><code>queue</code></td><td><span><code>next</code> \u0DB4\u0DC3\u0DD4 pick, \u0D91\u0DB8 \u0DC4\u0DD0\u0DA9\u0DBA\u0DB8 (batch \u0D91\u0D9A\u0DDA \u0D89\u0DAD\u0DD2\u0DBB\u0DD2\u0DBA).</span></td></tr>
<tr><td><code>batch</code>, <code>order</code></td><td><span><code>batch: { no, size, done }</code> (\u0DB8\u0DD9\u0DB8 \u0D92\u0D9A\u0D9A\u0DBA\u0DDA batch \u0D91\u0D9A) \u0DC3\u0DC4 order \u0D85\u0D82\u0D9A\u0DBA; \u0DC4\u0DD0\u0DB8 pick \u0D91\u0D9A\u0D9A\u0DB8 <code>next.orderNo</code> / <code>next.batchNo</code>. "Order \u0D85\u0D82\u0D9A \u0DC3\u0DC4 batch \u0D85\u0D82\u0D9A" \u0DB6\u0DBD\u0DB1\u0DCA\u0DB1.</span></td></tr>
<tr><td><code>name</code>, <code>role</code>, <code>shift</code>, <code>phone</code></td><td><span>Tooltip, card \u0DC3\u0DC4 drive \u0DB4\u0DD0\u0DAD\u0DD2 \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0DDA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 \u0DC3\u0DDA\u0DC0\u0D9A \u0DC0\u0DD2\u0DC3\u0DCA\u0DAD\u0DBB. \u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4.</span></td></tr>
<tr><td><code>carrying</code></td><td><span>\u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DC5 items \u0D9C\u0DAB\u0DB1.</span></td></tr>
<tr><td><code>route</code></td><td><span>\u0D85\u0DB3\u0DD2\u0DB1\u0DCA\u0DB1 \u0D95\u0DB1 \u0DBB\u0DDA\u0D9B\u0DCF\u0DC0: <code>[[x, y], [x, y], ...]</code> \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA, marker \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DD9\u0DB1.</span></td></tr>
<tr><td><code>distanceM</code>, <code>etaSeconds</code></td><td><span>\u0D8A\u0DC5\u0D9F \u0DB1\u0DD0\u0DC0\u0DAD\u0DD4\u0DB8 \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF route \u0D91\u0D9A\u0DDA \u0DAF\u0DD2\u0D9C \u0DC3\u0DC4 \u0D9C\u0DAD\u0DC0\u0DB1 \u0D9A\u0DCF\u0DBD\u0DBA.</span></td></tr></table></div>
<h3><span>Google \u0DC0\u0DD2\u0DBD\u0DCF\u0DC3\u0DBA\u0DDA drive mode: 3D, \u0DAF\u0DD2\u0DC1\u0DCF \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0DCA, \u0DC4\u0DAC</span></h3>

<p><b>Drive</b> \u0D94\u0DB6\u0DB1\u0DCA\u0DB1: \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D92\u0D9A\u0D9A\u0DBA \u0DB4\u0DC3\u0DD4\u0DB4\u0DC3 <b>3D</b> \u0DBD\u0DD9\u0DC3 (camera \u0D91\u0D9A \u0D87\u0DBD \u0D9A\u0DBB, \u0DAF\u0DD4\u0DBB \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD \u0DB8\u0DD3\u0DAF\u0DD4\u0DB8\u0DA7 \u0DB8\u0DD0\u0D9A\u0DD3) \u0DBA\u0DB1 \u0D85\u0DAD\u0DBB \u0DC3\u0DD0\u0DB8\u0DC0\u0DD2\u0DA7\u0DB8 \u0D89\u0DC4\u0DC5\u0DA7 \u0DBA\u0DB1 \u0DBD\u0DD9\u0DC3 \u0DC4\u0DD0\u0DBB\u0DDA. Navigation app \u0D91\u0D9A\u0D9A\u0DCA \u0DC0\u0D9C\u0DDA \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0DCA \u0DC4\u0DAD\u0DBB\u0D9A\u0DCA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2:</p>
<div class="scroll"><table><tr><th><span>\u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD</span></th><th><span>\u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 \u0DAF\u0DDA</span></th></tr>
<tr><td><b><span>\u0D89\u0DC4\u0DC5 (\u0D9A\u0DC5\u0DD4)</span></b></td><td><span>\u0D8A\u0DC5\u0D9F \u0DC4\u0DD0\u0DBB\u0DC0\u0DD4\u0DB8\u0DA7 <b>\u0D8A\u0DAD\u0DBD\u0DBA\u0D9A\u0DCA</b> (\u0D9A\u0DD9\u0DBD\u0DD2\u0DB1\u0DCA, \u0DC3\u0DD4\u0DB8\u0DA7\u0DC0 \u0DC0\u0DB8\u0DA7 / \u0DAF\u0D9A\u0DD4\u0DAB\u0DA7, \u0DC0\u0DB8\u0DA7 / \u0DAF\u0D9A\u0DD4\u0DAB\u0DA7, \u0DAD\u0DAF\u0DD2\u0DB1\u0DCA, U-turn, \u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DD2 \u0DC0\u0DD2\u0DA7 \u0D9A\u0DDC\u0DA9\u0DD2\u0DBA\u0D9A\u0DCA), \u0D92 \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF <b>\u0DAF\u0DD4\u0DBB</b> ("60 m"), \u0D8B\u0DB4\u0DAF\u0DD9\u0DC3 ("Turn gently to the left"), \u0D92 \u0DC3\u0DB3\u0DC4\u0DCF item \u0D91\u0D9A, \u0DC3\u0DC4 \u0D89\u0DB1\u0DCA \u0DB4\u0DC3\u0DD4 items.</span></td></tr>
<tr><td><b><span>\u0DB4\u0DC4\u0DC5</span></b></td><td><span><b>\u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DD9\u0DB1</b> \u0DC0\u0DDA\u0DBD\u0DCF\u0DC0, \u0D89\u0DAD\u0DD2\u0DBB\u0DD2 \u0D9A\u0DCF\u0DBD\u0DBA (\u0DAD\u0DAD\u0DCA\u0DB4\u0DBB \u0DC4\u0DDD \u0DB8\u0DD2\u0DB1\u0DD2\u0DAD\u0DCA\u0DAD\u0DD4) \u0DC3\u0DC4 \u0D89\u0DAD\u0DD2\u0DBB\u0DD2 \u0DAF\u0DD4\u0DBB (m \u0DC4\u0DDD km), \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0DBA\u0DDA \u0DC3\u0DD2\u0DA7 \u0D9A\u0DDC\u0DA9\u0DD2\u0DBA \u0DAF\u0D9A\u0DCA\u0DC0\u0DCF progress bar \u0D91\u0D9A\u0D9A\u0DCA \u0DC3\u0DB8\u0D9F.</span></td></tr>
<tr><td><b><span>\u0DB4\u0DD0\u0DAD\u0DCA\u0DAD (\u0DC0\u0DB8)</span></b></td><td><span>\u0D9A\u0DC0\u0DD4\u0DAF \u0D91\u0DC0\u0DB1\u0DCA\u0DB1\u0DDA: \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DCA (\u0DB1\u0DB8, \u0D85\u0D82\u0D9A\u0DBA, role, shift, <b>mobile \u0D85\u0D82\u0D9A\u0DBA</b>, cart) \u0DC4\u0DDD forklift \u0D91\u0D9A\u0D9A\u0DCA \u0DB1\u0DB8\u0DCA forklift \u0D91\u0D9A \u0DC3\u0DC4 \u0D91\u0DC4\u0DD2 <b>driver</b> \u0D91\u0D9A\u0DB8 \u0DC0\u0DD2\u0DC3\u0DCA\u0DAD\u0DBB \u0DC3\u0DB8\u0D9F. Robot \u0D91\u0D9A\u0D9A\u0DA7 model, battery \u0DC3\u0DC4 state.</span></td></tr>
<tr><td><b><span>\u0DBB\u0DC0\u0DD4\u0DB8\u0DCA \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DCA (\u0DAF\u0D9A\u0DD4\u0DAB)</span></b></td><td><span>\u0D89\u0DC0\u0DAD\u0DCA \u0DC0\u0DD3\u0DB8, <b>\u0DC4\u0DAC on / off</b>, zoom in \u0DC3\u0DC4 out.</span></td></tr></table></div>

<p><b>\u0DC4\u0DAC:</b> Drive \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DAD\u0DCA \u0DC0\u0DD2\u0DA7 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 "Navigation started. Next pick: Rice, quantity 6, at T1 R01 BY002." \u0D9A\u0DD2\u0DBA\u0DBA\u0DD2. \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 "In 60 metres, turn left." \u0DC3\u0DC4 \u0D9A\u0DDC\u0DB1\u0DA7 \u0DC5\u0D9F\u0DAF\u0DD3 "Turn left.", bin \u0D91\u0D9A\u0DDA\u0DAF\u0DD3 "You have arrived. Pick Rice, quantity 6.", \u0DC3\u0DC4 \u0D8A\u0DC5\u0D9F item \u0D91\u0D9A\u0DA7 "Picked. Next pick: ...". \u0D91\u0DBA browser \u0D91\u0D9A\u0DDA speech \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2 (\u0D9C\u0DDC\u0DB1\u0DD4 \u0DB1\u0DD0\u0DC4\u0DD0, internet \u0D95\u0DB1 \u0DB1\u0DD0\u0DC4\u0DD0), \u0DB4\u0DBB\u0DD2\u0DC1\u0DD3\u0DBD\u0D9A\u0DBA\u0DCF Drive \u0D94\u0DB6\u0DD6 \u0DB4\u0DC3\u0DD4 \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DD3, \u0DC3\u0DC4 speaker \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DD9\u0DB1\u0DCA \u0DB1\u0DD2\u0DC1\u0DCA\u0DC1\u0DB6\u0DCA\u0DAF \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A.</p>
<pre data-lang="js"><code>WarehouseMap.mount(el, {
  routeLine: true,                       // who gets a route line: true | false | 'employee' | 'forklift' | 'robot' | a list
  drive: ['forklift', 'robot'],          // who can be driven (same values)
  driveTilt: 50,                         // 3D tilt in degrees, 0 = flat map
  voice: true,                           // spoken directions (the user can still mute them)
  voiceLang: 'en-US'                     // language of the voice
});
map.setNavigation({ driveTilt: 0, voice: false });                           // change it later
map.setShow({ driveCards: false, employeeCard: false, voiceButton: false });   // hide parts</code></pre>

<p>Route line \u0D91\u0D9A 6 px \u0DB4\u0DC5\u0DBD\u0DBA\u0DD2, \u0DAF\u0DD9\u0DB4\u0DD0\u0DAD\u0DCA\u0DAD\u0DD9\u0DB1\u0DCA \u0DC3\u0DD4\u0DAF\u0DD4 3 px border \u0D91\u0D9A\u0D9A\u0DCA. \u0D91\u0DC4\u0DD2 <b>\u0D9A\u0DDC\u0DC5 \u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0D9A \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA\u0DBA\u0D9A\u0DCA</b> (\u0DB8\u0DD9\u0DB8 \u0D9A\u0DDC\u0DA7\u0DC3 \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DAD\u0DCA \u0DAD\u0DD0\u0DB1), \u0D85\u0D82\u0D9A \u0DAF\u0DD0\u0DB8\u0DD6 \u0DB1\u0DD0\u0DC0\u0DAD\u0DD4\u0DB8\u0DCA \u0DC3\u0DC4 \u0D85\u0DC0\u0DC3\u0DCF\u0DB1 \u0DB1\u0DD0\u0DC0\u0DAD\u0DD4\u0DB8\u0DDA \u0DBB\u0DAD\u0DD4 <b>\u0D9A\u0DDC\u0DA9\u0DD2\u0DBA\u0D9A\u0DCA</b> \u0DAD\u0DD2\u0DBA\u0DD9\u0DB1\u0DC0\u0DCF. \u0DB1\u0DC0 show variables: <code>driveCards</code> (\u0D89\u0DC4\u0DC5 \u0DC3\u0DC4 \u0DB4\u0DC4\u0DC5 \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0DCA), <code>employeeCard</code> (\u0DB4\u0DD0\u0DAD\u0DD2 \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD), <code>voiceButton</code> (\u0DB8\u0DD4\u0DC5\u0DD4 show variables 51).</p>
<h3><span>\u0D9A\u0DC0\u0DD4\u0DAF pick \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1\u0DDA \u0D9A\u0DD2\u0DBA\u0DCF \u0D94\u0DB6\u0DDA backend \u0D91\u0D9A \u0DAD\u0DD3\u0DBB\u0DAB\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2 (assign \u0DC3\u0DC4 picked)</span></h3>

<p>\u0D94\u0DB6\u0DDA\u0DB8 \u0DB4\u0DAF\u0DCA\u0DB0\u0DAD\u0DD2\u0DBA \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA \u0DB4\u0DCF\u0DBD\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1 \u0DC0\u0DD2\u0DA7 (<code>POST /api/live</code> \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DBA\u0DD0\u0DC0\u0DD6 \u0D92\u0D9A\u0D9A), \u0D9A\u0DC0\u0DD4\u0DBB\u0DD4\u0DB1\u0DCA\u0DA7 \u0D9A\u0DD4\u0DB8\u0DB1 item \u0D91\u0D9A\u0DAF \u0DC3\u0DC4 \u0D91\u0DBA \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DC5\u0DDA \u0D9A\u0DC0\u0DAF\u0DCF\u0DAF \u0D9A\u0DD2\u0DBA\u0DCF \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DA7 \u0D9A\u0DD2\u0DBA\u0DB1\u0DCA\u0DB1. \u0D91\u0DC0\u0DD2\u0DA7 \u0D92\u0D9A\u0D9A\u0DBA <b>\u0D8A\u0DC5\u0D9F pick \u0D91\u0D9A</b> (tooltip, card, route line, drive mode) \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DCF \u0DAD\u0DB8\u0DB1\u0DCA\u0DB8 \u0D8A\u0DC5\u0D9F item \u0D91\u0D9A\u0DA7 \u0DBA\u0DBA\u0DD2:</p>
<pre data-lang="http"><code>POST /api/live          { "warehouse": "W1", "workers": [ { "id": "E7", "x": 12, "y": 9, "name": "Nimal P.", "role": "Picker", "shift": "A", "phone": "+94 77 123 4567" } ] }
POST /api/picks         { "warehouse": "W1", "sku": "ITM-004", "qty": 2 }                    // creates the picks (201 { tasks: [ { id: "PK-0001", ... } ] })
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0001", "entityId": "E7" }            // E7 gets PK-0001; assign more and they form its queue
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0002", "entityId": "E7" }
POST /api/picks/picked  { "warehouse": "W1", "id": "PK-0001", "entityId": "E7" }            // taken out of the bin (stock goes down); E7 now goes to PK-0002
POST /api/picks/picked  { "warehouse": "W1", "id": "PK-0002", "entityId": "E7", "done": true } // last item: E7 is free again; "done" closes the order</code></pre>

<p>\u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB\u0DD4: <code>assign</code> \u0DC0\u0DD2\u0DC3\u0DD2\u0DB1\u0DCA <code>{ id, entityId, next, queue }</code> \u0DAF\u0DD9\u0DBA\u0DD2; <code>picked</code> \u0DC0\u0DD2\u0DC3\u0DD2\u0DB1\u0DCA <code>{ id, status, entityId, next, queue }</code> \u0DAF\u0DD9\u0DBA\u0DD2 (<code>next</code> = \u0D92\u0D9A\u0D9A\u0DBA \u0DAF\u0DD0\u0DB1\u0DCA \u0DBA\u0DB1 id \u0D91\u0D9A, \u0DB1\u0DD2\u0DAF\u0DC4\u0DC3\u0DCA \u0DB1\u0DB8\u0DCA <code>null</code>). \u0DAF\u0DDD\u0DC2: 404 \u0DB1\u0DDC\u0DAF\u0DB1\u0DCA\u0DB1\u0DCF pick \u0DC4\u0DDD \u0D92\u0D9A\u0D9A\u0DBA, 409 pick \u0D91\u0D9A \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA picked \u0DB1\u0DB8\u0DCA \u0DC4\u0DDD \u0D92\u0D9A\u0D9A\u0DBA built-in simulator \u0D91\u0D9A\u0DA7 \u0D85\u0DBA\u0DD2\u0DAD\u0DD2 \u0DB1\u0DB8\u0DCA. \u0D91\u0D9A\u0DB8 \u0D92\u0D9A\u0D9A\u0DBA \u0DB1\u0DD0\u0DC0\u0DAD \u0DB4\u0DD0\u0DC0\u0DBB\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A. Route line \u0D91\u0D9A \u0D92\u0D9A\u0D9A\u0DBA\u0DDA \u0DC3\u0DD2\u0DA7 queue \u0DB4\u0DD2\u0DC5\u0DD2\u0DC0\u0DD9\u0DC5\u0DA7 aisles \u0DC4\u0DBB\u0DC4\u0DCF \u0DC4\u0DD0\u0DB8 item \u0D91\u0D9A\u0DA7\u0DB8 \u0DBA\u0DBA\u0DD2.</p>
<h3><span>Order \u0D85\u0D82\u0D9A \u0DC3\u0DC4 batch \u0D85\u0D82\u0D9A</span></h3>

<p>\u0DC4\u0DD0\u0DB8 pick \u0D91\u0D9A\u0D9A\u0DA7\u0DB8 <b>order \u0D85\u0D82\u0D9A\u0DBA\u0D9A\u0DCA</b> (<code>orderNo</code>, \u0D8B\u0DAF\u0DCF: <code>ORD-1001</code>; \u0D91\u0D9A request \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DC3\u0DCF\u0DAF\u0DB1 \u0DC3\u0DD2\u0DBA\u0DBD\u0DD4 picks \u0D91\u0DBA \u0DB6\u0DD9\u0DAF\u0DCF \u0D9C\u0DB1\u0DD3) \u0D87\u0DAD. \u0D92\u0D9A\u0D9A\u0DBA\u0D9A\u0DCA \u0D91\u0D9A \u0D9C\u0DB8\u0DB1\u0D9A\u0DAF\u0DD3 <b>pick \u0D91\u0D9A\u0D9A\u0DA7 \u0DC0\u0DD0\u0DA9\u0DD2 \u0D9C\u0DAB\u0DB1\u0D9A\u0DCA</b> \u0D9C\u0DB1\u0DCA\u0DB1\u0DCF \u0DC0\u0DD2\u0DA7 \u0D92\u0DC0\u0DCF \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA\u0DB8 \u0D85\u0D82\u0D9A\u0DBA\u0D9A\u0DCA (<code>BT-0007</code>) \u0DC3\u0DC4\u0DD2\u0DAD <b>batch</b> \u0D91\u0D9A\u0D9A\u0DCA \u0DC0\u0DDA. \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D91\u0DBA \u0DC4\u0DD0\u0DB8 \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4\u0DA7\u0DB8, forklift \u0D91\u0D9A\u0D9A\u0DA7\u0DB8 \u0DC3\u0DC4 robot \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DD4\u0DA7\u0DB8 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2: tooltip \u0D91\u0D9A\u0DDA (<b>Batch BT-0007 \xB7 2 of 3</b>, <b>Order ORD-1001</b>), click card \u0DC3\u0DC4 pick card \u0DC0\u0DBD chip \u0D91\u0D9A\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 ("Pick 2 of 3 \xB7 order ORD-1001"), drive card \u0D91\u0D9A\u0DDA ("Batch BT-0007 \xB7 2 of 3 \xB7 Then ...") \u0DC3\u0DC4 <code>picked</code> package \u0D91\u0D9A\u0DDA (<code>orderNo</code>, <code>batchNo</code>). Pick \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0D87\u0DAD\u0DD2 \u0D92\u0D9A\u0D9A\u0DBA\u0D9A\u0DA7 batch \u0D85\u0D82\u0D9A\u0DBA\u0D9A\u0DCA \u0DB1\u0DD0\u0DC4\u0DD0. <code>show.batchNumbers: false</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD \u0DC3\u0D9F\u0DC0\u0DB1\u0DCA\u0DB1.</p>

<p><b>\u0D94\u0DB6\u0DDA \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DB8\u0D9F \u0D92\u0DC0\u0DCF \u0DBA\u0DD0\u0DC0\u0DD3\u0DB8.</b> Picks \u0DC3\u0DCF\u0DAF\u0DB1 \u0DC0\u0DD2\u0DA7 order \u0D85\u0D82\u0D9A\u0DBA \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1; \u0D91\u0D9A\u0DB8 \u0D92\u0D9A\u0D9A\u0DBA\u0DA7 \u0DAF\u0DD9\u0DC0\u0DB1 pick \u0D91\u0D9A\u0D9A\u0DCA assign \u0D9A\u0DC5 \u0DC0\u0DD2\u0D9C\u0DC3 batch \u0D91\u0D9A \u0D94\u0DB6 \u0DC0\u0DD9\u0DB1\u0DD4\u0DC0\u0DD9\u0DB1\u0DCA \u0DC3\u0DD1\u0DAF\u0DDA (\u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA <code>batch</code> \u0DC3\u0DB8\u0D9F \u0D94\u0DB6\u0DDA\u0DB8 \u0D85\u0D82\u0D9A\u0DBA\u0D9A\u0DCA \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1). \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0D92\u0D9A\u0D9A\u0DBA\u0DDA \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0DDA <code>batch</code> \u0DAF, <code>next</code> / <code>queue</code> \u0DC4\u0DD2 \u0DC4\u0DD0\u0DB8 pick \u0D91\u0D9A\u0D9A\u0DB8 <code>orderNo</code> \u0DC3\u0DC4 <code>batchNo</code> \u0DAF \u0D87\u0DAD.</p>
<pre data-lang="http"><code>POST /api/picks         { "warehouse": "W1", "sku": "ITM-004", "qty": 2, "order": "ORD-7731" }       // every pick of this request: orderNo "ORD-7731"
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0001", "entityId": "E7" }                    // 1 item: no batch number yet
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0002", "entityId": "E7" }                    // 2 items: batch "BT-0012" is made   -> { orderNo, batchNo, next, queue }
POST /api/picks/assign  { "warehouse": "W1", "id": "PK-0003", "entityId": "E7", "batch": "WAVE-42" } // or give your own batch number

// a row you push yourself can also say it directly (shown even without picks)
POST /api/live { "warehouse": "W1", "workers": [ { "id": "E7", "x": 12, "y": 9, "order": "ORD-7731", "batch": "WAVE-42", "batchSize": 3 } ] }

// what the map reads back
{ "id": "E7", ..., "order": "ORD-7731", "batch": { "no": "BT-0012", "size": 2, "done": 1 },
  "next": { "id": "PK-0002", "orderNo": "ORD-7731", "batchNo": "BT-0012", "item": "Tea", "qty": 2, ... } }</code></pre>

<p>Simulator \u0D91\u0D9A \u0D85\u0D82\u0D9A \u0DAD\u0DB8\u0DB1\u0DCA\u0DB8 \u0DC3\u0DCF\u0DAF\u0DBA\u0DD2: orders \u0DC3\u0DB3\u0DC4\u0DCF <code>ORD-1001</code>, <code>ORD-1002</code> ... \u0DC3\u0DC4 \u0DC5\u0D9F \u0D87\u0DAD\u0DD2 picks \u0DAF\u0DD9\u0D9A\u0DDA \u0DC4\u0DDD \u0DAD\u0DD4\u0DB1\u0DDA \u0DC4\u0DD0\u0DB8 batch \u0D91\u0D9A\u0D9A\u0DA7\u0DB8 <code>BT-0001</code>, <code>BT-0002</code> ... <code>picked</code> event \u0D91\u0D9A \u0DC3\u0DC4 <code>/api/picks/picked</code> \u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB \u0D91\u0DB8 \u0D85\u0D82\u0D9A \u0DB8 \u0DAD\u0DB6\u0DCF \u0D9C\u0DB1\u0DD3.</p>
<h3><span>\u0DC3\u0DDA\u0DC0\u0D9A \u0DC0\u0DD2\u0DC3\u0DCA\u0DAD\u0DBB \u0DC3\u0DC4 mobile \u0D85\u0D82\u0D9A</span></h3>

<p>\u0DC4\u0DD0\u0DB8 \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4\u0DA7\u0DB8 \u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4 <code>phone</code> \u0D91\u0D9A\u0D9A\u0DCA \u0DAD\u0DD2\u0DBA\u0DD9\u0DB1\u0DC0\u0DCF. \u0D91\u0DBA tooltip \u0D91\u0D9A\u0DDA ("Mobile"), click card \u0D91\u0D9A\u0DDA \u0DC3\u0DC4 drive \u0DB4\u0DD0\u0DAD\u0DD2 \u0D9A\u0DCF\u0DA9\u0DCA\u0DB4\u0DAD\u0DDA \u0DB4\u0DD9\u0DB1\u0DDA (\u0DAF\u0DD4\u0DBB\u0D9A\u0DAE\u0DB1\u0DBA\u0DDA \u0DAD\u0DA7\u0DCA\u0DA7\u0DD4 \u0D9A\u0DBB \u0D87\u0DB8\u0DAD\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A). Forklift \u0D91\u0D9A\u0D9A\u0DCA \u0D91\u0DC4\u0DD2 driver \u0D9C\u0DDA \u0DB1\u0DB8, \u0D85\u0D82\u0D9A\u0DBA, role, shift \u0DC3\u0DC4 mobile \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2. Sample \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA\u0DA7 \u0DC0\u0DCA\u200D\u0DBA\u0DCF\u0DA2 \u0D85\u0D82\u0D9A; \u0DC3\u0DD0\u0DB6\u0DD1 \u0D92\u0DC0\u0DCF \u0DB8\u0DD9\u0DBD\u0DD9\u0DC3 \u0DAF\u0DD9\u0DB1\u0DCA\u0DB1:</p>
<pre data-lang="http"><code>POST /api/identity  { "code": "EMP-003", "phone": "+94 77 999 8888" }                // name and phone can be sent together or alone
POST /api/live      { "workers": [ { "id": "E7", "x": 12, "y": 9, "name": "Nimal P.", "role": "Picker", "shift": "A", "phone": "+94 77 123 4567", "heading": 90 } ] }</code></pre>
<div class="note"><span><b>Pick \u0D91\u0D9A\u0D9A\u0DA7 \u0DB4\u0DC3\u0DD4 \u0D92\u0D9A\u0D9A\u0DBA \u0D85\u0DB1\u0DD9\u0D9A\u0DCA \u0DB4\u0DCF\u0DBB\u0DA7 "\u0DB4\u0DD0\u0DB1" \u0D9C\u0DD2\u0DBA\u0DDA \u0D87\u0DBA\u0DD2:</b> marker \u0D91\u0D9A \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0 \u0D85\u0DB1\u0DD4\u0DC0 \u0DB4\u0DCF\u0DBB\u0DDA \u0DAF\u0D9A\u0DD4\u0DAB\u0DD4 \u0DC4\u0DDD \u0DC0\u0DB8\u0DCA \u0DB4\u0DA7\u0DD2\u0DBA \u0DB8\u0DAD \u0DC3\u0DD2\u0DA7\u0DD3. \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0 \u0DC4\u0DD0\u0DBB\u0DD4\u0DAB\u0DD4 \u0DC0\u0DD2\u0DA7 (item \u0D91\u0D9A \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DBB \u0D86\u0DB4\u0DC3\u0DD4 \u0DC4\u0DD0\u0DBB\u0DD4\u0DAB\u0DD4 \u0DC0\u0DD2\u0DA7) \u0DB4\u0DD0\u0DAD\u0DD2 \u0D95\u0DC6\u0DCA\u0DC3\u0DD9\u0DA7\u0DCA \u0D91\u0D9A \u0D91\u0D9A\u0DC0\u0DBB \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DD4\u0DAB\u0DD4 \u0DB1\u0DD2\u0DC3\u0DCF marker \u0D91\u0D9A \u0D91\u0D9A\u0DC0\u0DBB \u0D85\u0DB1\u0DD9\u0D9A\u0DCA \u0DB4\u0DA7\u0DD2\u0DBA\u0DA7 \u0DBD\u0DD2\u0DC3\u0DCA\u0DC3\u0DCF \u0D9C\u0DD2\u0DBA\u0DCF. \u0DAF\u0DD0\u0DB1\u0DCA server \u0D91\u0D9A \u0D91\u0DBA \u0D9A\u0DCA\u200D\u0DBB\u0DB8\u0DBA\u0DD9\u0DB1\u0DCA (\u0DAD\u0DAD\u0DCA\u0DB4\u0DBB\u0DBA\u0DA7 1.3 m) \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2, \u0DB4\u0DA7\u0DD2 \u0DB8\u0DCF\u0DBB\u0DD4\u0DC0\u0D9A\u0DCA \u0DC0\u0D9C\u0DDA. \u0DB1\u0DD2\u0DBA\u0DD0\u0DAF\u0DD2 40\u0D9A test \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0D9A\u0DD2\u0DC3\u0DD2\u0DAF\u0DD4 \u0D92\u0D9A\u0D9A\u0DBA\u0D9A\u0DCA \u0DB1\u0DD2\u0DBA\u0DD0\u0DAF\u0DD2 \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA \u0D85\u0DAD\u0DBB 3.2 m \u0DA7 \u0DC0\u0DD0\u0DA9\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA \u0DB1\u0DDC\u0DBA\u0DB1 \u0DB6\u0DC0 \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2.</span></div>
<h3><span>Manager, \u0DC3\u0DDA\u0DC0\u0D9A, forklift driver \u0DC3\u0DC4 robot \u0DC3\u0DB3\u0DC4\u0DCF \u0DAD\u0DD2\u0DBB</span></h3>

<p><code>view</code> option \u0D91\u0D9A\u0D9A\u0DCA \u0DC4\u0DD0\u0DB8 \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DD4\u0DA7\u0DB8 \u0DC4\u0DBB\u0DD2 \u0DAD\u0DD2\u0DBB\u0DBA \u0DAF\u0DD9\u0DBA\u0DD2. <b>Manager</b> view = \u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 (\u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD on, \u0D92\u0D9A\u0D9A\u0DBA\u0D9A\u0DCA click \u0D9A\u0DC5 \u0DC0\u0DD2\u0DA7 \u0D91\u0DC4\u0DD2 card \u0D91\u0D9A). \u0D85\u0DB1\u0DD9\u0D9A\u0DCA \u0DAD\u0DD4\u0DB1 <b>\u0D91\u0D9A \u0D92\u0D9A\u0D9A\u0DBA\u0D9A</b> \u0DAD\u0DD2\u0DBB\u0DBA\u0DBA\u0DD2: \u0D94\u0DB6 <code>unit</code> (\u0D91\u0DC4\u0DD2 id, code, \u0DC4\u0DDD forklift \u0D91\u0D9A \u0DB4\u0DAF\u0DD2\u0DB1 \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DCF\u0D9C\u0DDA code) \u0DAF\u0DD9\u0DBA\u0DD2; \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0D91\u0DBA \u0DAD\u0DDD\u0DBB\u0DCF, drive mode on \u0D9A\u0DBB, pick card \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DCF, header, legend \u0DC3\u0DC4 \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DCA \u0DC3\u0D9F\u0DC0\u0DBA\u0DD2.</p>
<pre data-lang="js"><code>// manager screen
WarehouseMap.mount(el, { baseUrl, view: 'manager' });

// the employee's phone: follows EMP-007, drive mode on, pick card on
WarehouseMap.mount(el, { baseUrl, view: 'employee', unit: 'EMP-007', apiKey: 'change-me' });

// the forklift driver's screen: pass the forklift id or the driver's employee code
WarehouseMap.mount(el, { baseUrl, view: 'forklift', unit: 'FL-05' });

// the robot's screen, with voice off
WarehouseMap.mount(el, { baseUrl, view: 'robot', unit: 'RB-01', voice: false });

// later, without remounting
map.setNavigation({ unit: 'EMP-012', autoDrive: true, pickCard: ['employee', 'forklift'] });</code></pre>
<h3><span>Pick card \u0D91\u0D9A \u0DC3\u0DC4 Picked \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8</span></h3>

<p>\u0D92\u0D9A\u0D9A\u0DBA\u0D9A\u0DA7 \u0D8A\u0DC5\u0D9F pick \u0D91\u0D9A\u0D9A\u0DCA \u0D87\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7 <b>pick card</b> \u0D91\u0D9A item \u0DC3\u0DC4 \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA, bin \u0D91\u0D9A (\u0DAD\u0DD0\u0DB1 \u0DC3\u0DC4 \u0DAF\u0DD4\u0DBB), \u0D89\u0DB1\u0DCA \u0DB4\u0DC3\u0DD4 \u0DAF\u0DDA \u0DC3\u0DC4 \u0D9A\u0DCF\u0DBD\u0DB8\u0DCF\u0DB1\u0DBA\u0D9A\u0DCA \u0DC3\u0DC4\u0DD2\u0DAD \u0D9A\u0DC5\u0DD4 <b>Picked</b> \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0D9A\u0DCA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2. <code>pickCard: true</code> (\u0DC4\u0DDD \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0DCA\u0D9C\u0DBA\u0D9A\u0DCA, \u0DC4\u0DDD \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0\u0D9A\u0DCA) \u0DC3\u0DB8\u0D9F on \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (employee, forklift, robot views \u0DC0\u0DBD on). Click card \u0D91\u0D9A (\u0DB1\u0DB8, \u0DAD\u0DAD\u0DCA\u0DAD\u0DCA\u0DC0\u0DBA, mobile, \u0DAF\u0DD4\u0DBB) \u0D91\u0DB8 \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA\u0DB8 \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1 \u0D85\u0DAD\u0DBB Drive \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8 Picked \u0D85\u0DC3\u0DBD \u0DAD\u0DD2\u0DBA\u0DD9\u0DB1\u0DC0\u0DCF.</p>

<p><b>Picked</b> \u0D94\u0DB6\u0DD6 \u0DC0\u0DD2\u0DA7 \u0DAF\u0DD9\u0DBA\u0D9A\u0DCA \u0DC3\u0DD2\u0DAF\u0DD4\u0DC0\u0DDA: package \u0D91\u0D9A \u0DC3\u0DB8\u0D9F <code>picked</code> event \u0D91\u0D9A \u0DB1\u0DD0\u0D9C\u0DD9\u0DBA\u0DD2, \u0DC3\u0DC4 \u0D91\u0DBA \u0D94\u0DB6\u0DDA backend \u0D91\u0D9A\u0DA7 post \u0D9A\u0DBB\u0DBA\u0DD2 (<code>POST /api/picks/picked</code>, warehouse, pick id \u0DC3\u0DC4 \u0D92\u0D9A\u0D9A\u0DBA \u0DC3\u0DB8\u0D9F; <code>apiKey</code> \u0DC4\u0DDD <code>headers</code> \u0DAF\u0DD4\u0DB1\u0DCA\u0DB1\u0DDC\u0DAD\u0DCA API key \u0D91\u0D9A \u0DBA\u0DD0\u0DC0\u0DDA). \u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB <code>pickresult</code> event \u0D91\u0D9A \u0DBD\u0DD9\u0DC3 \u0D91\u0DBA\u0DD2, \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0D92\u0D9A\u0D9A\u0DBA \u0D8A\u0DC5\u0D9F item \u0D91\u0D9A \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2.</p>
<pre data-lang="js"><code>map.on('picked', pack => console.log(pack));
// { id: 'PK-0001', sku: 'ITM-004', item: 'Tea', qty: 6, location: 'W1-R03-BY012', warehouse: 'W1',
//   entityId: 'E7', kind: 'employee', code: 'EMP-007', name: 'Nimal P.', at: '2026-12-19T10:22:31.000Z' }
map.on('pickresult', res => console.log(res.ok, res.status, res.json));   // res.json = { id, status, entityId, next, queue }

// React
&lt;WarehouseView baseUrl={url} view="employee" unit="EMP-007" onPicked={p => ...} onPickResult={r => ...} /&gt;

// only tell my own code, do not post to the package server
WarehouseMap.mount(el, { baseUrl, view: 'employee', unit: 'EMP-007', pickPost: false });</code></pre>
<h3><span>\u0D89\u0DAF\u0DD2\u0DBB\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA traffic, badges \u0DC3\u0DC4 stats card \u0D91\u0D9A</span></h3>

<p><b>Traffic:</b> drive mode \u0D91\u0D9A\u0DDA\u0DAF\u0DD3 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0 \u0DAF\u0DD2\u0D9C\u0DDA \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA 14\u0D9A\u0DCA \u0D89\u0DAF\u0DD2\u0DBB\u0DD2\u0DBA \u0DB6\u0DBD\u0DBA\u0DD2. \u0D91\u0DB8 \u0DB4\u0DA7\u0DD2\u0DBA\u0DDA\u0DB8 (\u0DB4\u0DCA\u200D\u0DBB\u0DAD\u0DD2\u0DC0\u0DD2\u0DBB\u0DD4\u0DAF\u0DCA\u0DB0 \u0DB4\u0DA7\u0DD2\u0DBA\u0DDA \u0DB1\u0DDC\u0DC0\u0DDA) \u0DC0\u0DCF\u0DC4\u0DB1\u0DBA\u0D9A\u0DCA \u0D87\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA \u0D89\u0DC4\u0DC5 card \u0D91\u0D9A \u0DBA\u0DA7 \u0D87\u0DAD\u0DD2 \u0D9A\u0DD4\u0DA9\u0DCF <b>traffic card</b> \u0D91\u0D9A amber \u0DC0\u0DD3 <b>"Slow down - Forklift ahead \xB7 8 m"</b> \u0D9A\u0DD2\u0DBA\u0DB1 \u0D85\u0DAD\u0DBB \u0DC4\u0DAC \u0D92\u0D9A\u0D9A\u0DBA\u0D9A\u0DA7 \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB 12\u0D9A\u0DA7 \u0DC0\u0DBB\u0D9A\u0DCA \u0D9A\u0DD2\u0DBA\u0DBA\u0DD2. <b>\u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4 \u0D85\u0DC3\u0DBD \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4 \u0D87\u0DAD\u0DD2 \u0DC0\u0DD3\u0DB8 \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0DD2\u0DA7\u0D9A \u0D91\u0DBA \u0D85\u0DC0\u0DD4\u0DBD\u0DD4\u0DC0\u0DB1\u0DCA\u0DB1\u0DDA \u0DB1\u0DD0\u0DC4\u0DD0</b>: \u0D91\u0DBA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1\u0DCA\u0DB1\u0DDA \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DD4 \u0D89\u0DAF\u0DD2\u0DBB\u0DD2\u0DBA\u0DDA forklift \u0DC4\u0DDD robot \u0D9A\u0DD9\u0DB1\u0DD9\u0D9A\u0DCA \u0D87\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7, \u0DC4\u0DDD forklift / robot \u0D91\u0D9A\u0D9A\u0DCA \u0D89\u0DAF\u0DD2\u0DBB\u0DD2\u0DBA\u0DDA \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DD9\u0D9A\u0DCA (\u0DC4\u0DDD \u0DC0\u0DD9\u0DB1\u0DAD\u0DCA \u0DC0\u0DCF\u0DC4\u0DB1\u0DBA\u0D9A\u0DCA) \u0D87\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7 \u0DB4\u0DB8\u0DAB\u0DD2. \u0D89\u0DAF\u0DD2\u0DBB\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA \u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7 \u0D91\u0DB8 card \u0D91\u0D9A\u0DB8 \u0D9A\u0DDC\u0DC5 \u0DC0\u0DD3 <b>"Road clear"</b> \u0D9A\u0DD2\u0DBA\u0DBA\u0DD2. <code>show.trafficWarning: false</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA \u0DC3\u0D9F\u0DC0\u0DB1\u0DCA\u0DB1.</p>

<p><b>Badges:</b> \u0D95\u0DB1\u0DD1\u0DB8 \u0DB4\u0DDA\u0DC5\u0DD2\u0DBA\u0D9A\u0DA7 <code>badge: "PICKER"</code> \u0DC4\u0DDD <code>badge: { "text": "VIP", "color": "#188038" }</code> \u0DAF\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A (\u0D85\u0D9A\u0DD4\u0DBB\u0DD4 14, hex \u0DB4\u0DCF\u0DA7). \u0D91\u0DBA marker \u0D91\u0D9A \u0D89\u0DC4\u0DC5\u0DD2\u0DB1\u0DCA \u0D85\u0DB3\u0DD2\u0DBA\u0DD2; <code>show.badges: false</code> \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD \u0DC3\u0D9F\u0DC0\u0DBA\u0DD2. \u0D94\u0DB6\u0DDA\u0DB8 forklifts \u0DC3\u0DB3\u0DC4\u0DCF driver \u0DAF \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1: <code>operator: { code, name, role, shift, phone }</code>. Robots \u0DA7 <code>battery</code>, <code>mode</code>, <code>model</code> \u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A.</p>
<pre data-lang="http"><code>POST /api/live { "warehouse": "W1",
  "vehicles": [ { "id": "FL-77", "type": "forklift", "x": 40.2, "y": 18.5, "heading": 90, "badge": { "text": "VIP", "color": "#188038" },
                  "operator": { "code": "EMP-900", "name": "Kamal Perera", "role": "Forklift driver", "shift": "A", "phone": "+94 77 555 0000" } },
                { "id": "RB-9", "type": "agv", "x": 20, "y": 9, "battery": 76, "mode": "auto", "badge": "AGV" } ],
  "workers":  [ { "id": "E7", "x": 12, "y": 9, "name": "Nimal P.", "role": "Picker", "phone": "+94 77 123 4567", "badge": "PICKER" } ] }</code></pre>

<p><b>Stats card \u0D91\u0D9A</b> (\u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DD9\u0DB1 \u0DC0\u0DDA\u0DBD\u0DCF\u0DC0, \u0DB8\u0DD2\u0DB1\u0DD2\u0DAD\u0DCA\u0DAD\u0DD4 / \u0DAD\u0DAD\u0DCA\u0DB4\u0DBB, \u0DAF\u0DD4\u0DBB, progress bar) \u0DAF\u0DD0\u0DB1\u0DCA <b>\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA off</b>. <code>show.driveStats: true</code> \u0DB8\u0D9C\u0DD2\u0DB1\u0DCA on \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0DC3\u0DA7\u0DC4\u0DB1: \u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA <code>false</code> \u0DC0\u0DB1 \u0D91\u0D9A\u0DB8 show variable \u0D91\u0D9A <code>driveStats</code>.</p>
<h3><span>\u0D9A\u0DAE\u0DB1 \u0DAF\u0DD2\u0DC1\u0DCF: \u0D9C\u0DD0\u0DC4\u0DD0\u0DAB\u0DD4 \u0DC4\u0DDD \u0DB4\u0DD2\u0DBB\u0DD2\u0DB8\u0DD2 \u0DC4\u0DAC</span></h3>

<p>\u0DB4\u0DD4\u0DAF\u0DCA\u0D9C\u0DBD\u0DBA\u0DCF \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0D91\u0D9A\u0DCA \u0DC0\u0DBB\u0D9A\u0DCA tap \u0DC4\u0DDD click \u0D9A\u0DC5 \u0DB4\u0DC3\u0DD4 \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA browsers \u0DC0\u0DBD\u0DA7 \u0D9A\u0DAE\u0DB1\u0DBA\u0DA7 \u0D89\u0DA9 \u0DAF\u0DD9\u0DBA\u0DD2. \u0D92 \u0DC0\u0DB1 \u0DAD\u0DD9\u0D9A\u0DCA \u0DB4\u0DC5\u0DB8\u0DD4 \u0DC0\u0DCF\u0D9A\u0DCA\u200D\u0DBA\u0DBA \u0DBB\u0DD0\u0DB3\u0DD3 \u0DC3\u0DD2\u0DA7\u0DD3, \u0D89\u0DC4\u0DC5 card \u0D91\u0D9A <b>"Tap anywhere to turn the voice on"</b> \u0D9A\u0DD2\u0DBA\u0DBA\u0DD2, \u0DC3\u0DC4 \u0DB4\u0DC5\u0DB8\u0DD4 tap \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DBB\u0DD0\u0DB3\u0DD3 \u0DC3\u0DD2\u0DA7\u0DD2 \u0DC0\u0DCF\u0D9A\u0DCA\u200D\u0DBA\u0DBA \u0D9A\u0DD2\u0DBA\u0DC0\u0DDA. \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 \u0DC4\u0DD0\u0DB8 \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0\u0D9A\u0DCA\u0DB8 \u0D9A\u0DD2\u0DBA\u0DC0\u0DDA: "Navigation started. Next pick: ...", "In 60 metres, turn left.", "Turn left.", "Slow down. Forklift ahead.", "You have arrived. Pick Tea, quantity 6." \u0DAF\u0D9A\u0DD4\u0DAB\u0DD4 \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD\u0DDA \u0DBB\u0DC0\u0DD4\u0DB8\u0DCA \u0DB6\u0DDC\u0DAD\u0DCA\u0DAD\u0DB8\u0DCA \u0DC4\u0DAC on / off \u0D9A\u0DBB\u0DB1 \u0D85\u0DAD\u0DBB <b>\u0D9C\u0DD0\u0DC4\u0DD0\u0DAB\u0DD4 \u0DC3\u0DC4 \u0DB4\u0DD2\u0DBB\u0DD2\u0DB8\u0DD2</b> \u0D85\u0DAD\u0DBB \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DBA\u0DD2. \u0DC4\u0DAC \u0D8B\u0DB4\u0DCF\u0D82\u0D9C\u0DBA\u0DDA \u0DC3\u0DCA\u0DAE\u0DCF\u0DB4\u0DD2\u0DAD \u0DC4\u0DAC \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0D91\u0DBA\u0DD2 (Windows, Android, iPhone \u0DC3\u0DC4 Chrome \u0DC3\u0DD2\u0DBA\u0DBD\u0DCA\u0DBD\u0DA7\u0DB8 \u0D89\u0D82\u0D9C\u0DCA\u200D\u0DBB\u0DD3\u0DC3\u0DD2 \u0D9C\u0DD0\u0DC4\u0DD0\u0DAB\u0DD4 \u0DC3\u0DC4 \u0DB4\u0DD2\u0DBB\u0DD2\u0DB8\u0DD2 \u0DC4\u0DAC \u0D87\u0DAD); \u0D8B\u0DB4\u0DCF\u0D82\u0D9C\u0DBA\u0D9A \u0D91\u0D9A\u0D9A\u0DCA \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0D87\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA \u0D91\u0D9A\u0DB8 \u0DC4\u0DAC \u0D89\u0DC4\u0DC5 \u0DC4\u0DDD \u0DB4\u0DC4\u0DC5 pitch \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0DC0\u0DDA.</p>

<p><b>\u0DB4\u0DC5\u0DB8\u0DD4 \u0DC3\u0DD0\u0D9A\u0DD0\u0DC3\u0DCA\u0DB8 \u0D9C\u0DB6\u0DA9\u0DCF settings \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0D91\u0DBA\u0DD2.</b> <code>data/server.json</code> \u0DC4\u0DD2 \u0DC4\u0DD0\u0DB8 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0D9A\u0DCA\u0DB8 \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DCA\u0DB1\u0DCF \u0DC0\u0DD2\u0DA7 \u0DBD\u0DB6\u0DCF\u0D9C\u0DB1\u0DCA\u0DB1\u0DCF <code>ui</code> \u0D9A\u0DDC\u0DA7\u0DC3\u0D9A\u0DCA \u0DC3\u0DC4 \u0D91\u0D9A\u0DCA \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DCA \u0DC3\u0DB3\u0DC4\u0DCF \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7 <code>uiByWarehouse</code> \u0D87\u0DAD. \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0D9A\u0DA7 option \u0D91\u0D9A \u0DAF\u0DD3 \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA\u0DB8 \u0D91\u0D9A\u0D9A\u0DCA \u0DAD\u0DDD\u0DBB\u0DCF \u0D9C\u0DAD \u0DC4\u0DD0\u0D9A.</p>
<pre data-lang="json"><code>"ui": { "voice": true, "voiceGender": "female", "voiceLang": "en-US", "driveCamera": "perspective", "driveTilt": 50 },
"uiByWarehouse": { "W2": { "voiceGender": "male" } }</code></pre>
<pre data-lang="js"><code>WarehouseMap.mount(el, { baseUrl, view: 'employee', unit: 'EMP-007', voiceGender: 'male', voiceLang: 'en-GB' });   // this page: a man, British English
map.setNavigation({ voiceGender: 'female', voiceName: 'Microsoft Zira' });                                       // an exact voice of the device
map.on('voice', v => console.log(v.on, v.gender));</code></pre>
<h3><span>\u0DB4\u0DD0\u0DC4\u0DD0\u0DAF\u0DD2\u0DBD\u0DD2\u0DC0 \u0DB4\u0DC0\u0DAD\u0DD2\u0DB1 3D camera</span></h3>

<p>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC3\u0DD0\u0DB6\u0DD1 <b>perspective camera</b> \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA (\u0D85\u0D82\u0DC1\u0D9A 50\u0D9A \u0D87\u0DBD) \u0D85\u0DB1\u0DD4\u0D9C\u0DB8\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2, \u0D9C\u0DDC\u0DA9\u0DB1\u0DD0\u0D9C\u0DD2\u0DBD\u0DCA\u0DBD \u0DC0\u0DA7\u0DCF \u0DB6\u0DD2\u0DB8 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0D9A\u0DCA \u0DC0\u0D9C\u0DDA \u0D85\u0DC5\u0DD4 \u0DB4\u0DCF\u0DA7\u0DBA\u0DD2, \u0DAF\u0DD4\u0DBB \u0DB4\u0DD0\u0DAD\u0DCA\u0DAD \u0DB8\u0DD3\u0DAF\u0DD4\u0DB8\u0DA7 \u0DB8\u0DD0\u0D9A\u0DD3 \u0DBA\u0DBA\u0DD2, \u0D91\u0DB6\u0DD0\u0DC0\u0DD2\u0DB1\u0DCA \u0DC3\u0DD4\u0DAF\u0DD4 \u0DC4\u0DD2\u0DC3\u0DCA \u0DAD\u0DD0\u0DB1\u0D9A\u0DCA \u0DB1\u0DD0\u0DC4\u0DD0. Camera \u0D91\u0D9A \u0D92\u0D9A\u0D9A\u0DBA \u0DAD\u0DD2\u0DBB\u0DBA\u0DDA \u0DB4\u0DC4\u0DC5 \u0D9A\u0DDC\u0DA7\u0DC3\u0DDA, \u0DC4\u0DDD pick card \u0D91\u0D9A \u0DAD\u0DD2\u0DBB\u0DBA\u0DDA \u0D87\u0DAD\u0DD2 \u0DC0\u0DD2\u0DA7 \u0DB8\u0DD0\u0DAF \u0D85\u0DC3\u0DBD\u0DD2\u0DB1\u0DCA \u0DAD\u0DB6\u0DBA\u0DD2. \u0D89\u0DAD\u0DCF \u0DB4\u0DD0\u0DBB\u0DAB\u0DD2 \u0DAD\u0DD2\u0DBB\u0DBA\u0D9A \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB8\u0DAF\u0D9A\u0DCA \u0DB6\u0DDC\u0DB3 \u0DB1\u0DB8\u0DCA <code>driveCamera: 'oblique'</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1: \u0D87\u0DBD \u0DC0\u0DD3\u0DB8 \u0DC3\u0DBB\u0DBD 2D \u0DC4\u0DD0\u0D9A\u0DD2\u0DBD\u0DD3\u0DB8\u0D9A\u0DCA \u0DC0\u0DB1 \u0D85\u0DAD\u0DBB \u0DC3\u0DD0\u0DB8\u0DC0\u0DD2\u0DA7\u0DB8 \u0DB4\u0DD0\u0DC4\u0DD0\u0DAF\u0DD2\u0DBD\u0DD2\u0DBA\u0DD2. <code>driveTilt: 0</code> \u0DB4\u0DD0\u0DAD\u0DBD\u0DD2 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DAF\u0DD9\u0DBA\u0DD2.</p>
<pre data-lang="js"><code>map.setNavigation({ driveCamera: 'oblique', driveTilt: 45 });
map.setShow({ driveStats: true, pickCard: true, trafficWarning: true, badges: true });</code></pre>
<table><tr><th><span>Option / variable</span></th><th><span>\u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA</span></th><th><span>\u0D9A\u0DBB\u0DB1 \u0DAF\u0DDA</span></th></tr>
<tr><td><code>view</code></td><td><code>'manager'</code></td><td>'manager' | 'employee' | 'forklift' | 'robot'</td></tr>
<tr><td><code>unit</code>, <code>autoDrive</code></td><td>-, <code>true</code> (views)</td><td><span>\u0DAD\u0DD2\u0DBB\u0DBA \u0D85\u0DB1\u0DD4\u0D9C\u0DB8\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1 \u0D92\u0D9A\u0D9A\u0DBA; \u0D91\u0DC4\u0DD2 drive mode \u0DB4\u0DA7\u0DB1\u0DCA \u0D9C\u0DB1\u0DD3.</span></td></tr>
<tr><td><code>pickCard</code></td><td><code>false</code>, <code>true</code> (views)</td><td><span>Pick card \u0D91\u0D9A \u0D9A\u0DCF\u0DA7\u0DAF: true, false, \u0DC0\u0DBB\u0DCA\u0D9C\u0DBA\u0D9A\u0DCA \u0DC4\u0DDD \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0\u0D9A\u0DCA.</span></td></tr>
<tr><td><code>pickPost</code>, <code>apiKey</code>, <code>headers</code></td><td><code>true</code></td><td><span>Picked <code>/api/picks/picked</code> \u0DC0\u0DD9\u0DAD post \u0D9A\u0DBB\u0DBA\u0DD2; false = event \u0DB4\u0DB8\u0DAB\u0DD2.</span></td></tr>
<tr><td><code>voice</code>, <code>voiceGender</code>, <code>voiceLang</code>, <code>voiceName</code></td><td><code>true</code>, <code>'female'</code>, <code>'en-US'</code></td><td><span>\u0D9A\u0DAE\u0DB1 \u0DAF\u0DD2\u0DC1\u0DCF, \u0D9C\u0DD0\u0DC4\u0DD0\u0DAB\u0DD4 \u0DC4\u0DDD \u0DB4\u0DD2\u0DBB\u0DD2\u0DB8\u0DD2, \u0DB7\u0DCF\u0DC2\u0DCF\u0DC0, \u0D8B\u0DB4\u0DCF\u0D82\u0D9C\u0DBA\u0DDA \u0DB1\u0DD2\u0DC1\u0DCA\u0DA0\u0DD2\u0DAD \u0DC4\u0DAC. \u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2 <code>data/server.json</code> \u0DC4\u0DD2 <code>ui</code> \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA.</span></td></tr>
<tr><td><code>driveCamera</code>, <code>driveTilt</code></td><td><code>'perspective'</code>, <code>50</code></td><td><span>3D camera \u0DC0\u0DBB\u0DCA\u0D9C\u0DBA \u0DC3\u0DC4 \u0D87\u0DBD \u0DC0\u0DD3\u0DB8.</span></td></tr>
<tr><td><code>show.driveStats</code></td><td><code>false</code></td><td><span>\u0DB4\u0DD0\u0DB8\u0DD2\u0DAB\u0DD9\u0DB1 / \u0D9A\u0DCF\u0DBD\u0DBA / \u0DAF\u0DD4\u0DBB card \u0D91\u0D9A.</span></td></tr>
<tr><td><code>show.pickCard</code>, <code>trafficWarning</code>, <code>badges</code>, <code>batchNumbers</code></td><td><code>true</code></td><td><span>Pick card \u0D91\u0D9A, \u0DC3\u0DD9\u0DB8\u0DD2\u0DB1\u0DCA \u0DBA\u0DB1\u0DCA\u0DB1 \u0D85\u0DC0\u0DC0\u0DCF\u0DAF\u0DBA, \u0DC4\u0DDD badges \u0DC3\u0D9F\u0DC0\u0DB1\u0DCA\u0DB1.</span></td></tr></table>
<div class="note"><span>\u0DC3\u0DD0\u0DB6\u0DD1 browser \u0D91\u0D9A\u0D9A \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5\u0DCF (<code>viewer/selftest.html</code> \u0DC4\u0DD2 checks 17 + 13), \u0DC3\u0DC4 package server \u0DB1\u0DDC\u0DC0\u0DB1 backends \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA (\u0DC3\u0DBB\u0DBD Node.js \u0DC3\u0DC4 Python) \u0DC3\u0DB8\u0D9F; \u0D92\u0DC0\u0DCF \u0DBA\u0DC0\u0DB1\u0DCA\u0DB1\u0DDA <code>heading</code> \u0DC3\u0DC4 <code>route</code> \u0DB4\u0DB8\u0DAB\u0DD2.</span></div>
`}},plainjs:{id:"plainjs",cat:"integrate",title:{en:"Plain HTML and JavaScript",si:"\u0DC3\u0DBB\u0DBD HTML \u0DC3\u0DC4 JavaScript"},html:{en:`

<p>No framework, no build step, no <code>npm</code>: one HTML file and the two script files. This is the page <code>examples/plain-html/index.html</code> (it was loaded in a browser and tested). It also has two drop-downs that switch the route line and drive mode per kind.</p>

<pre data-lang="html" data-file="index.html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width,initial-scale=1"&gt;
  &lt;title&gt;Warehouse map&lt;/title&gt;
  &lt;style&gt;html, body { height: 100%; margin: 0; } #map { height: 100%; }&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;div id="map"&gt;&lt;/div&gt;

  &lt;!-- the two files of the package; the server address is the only thing to change --&gt;
  &lt;script src="http://127.0.0.1:5173/src/icons.js"&gt;&lt;/script&gt;
  &lt;script src="http://127.0.0.1:5173/src/warehouse-map.js"&gt;&lt;/script&gt;
  &lt;script&gt;
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: 'http://127.0.0.1:5173',
      warehouse: 'W1',
      theme: 'auto',
      routeLine: true,
      drive: 'forklift'
    }).then(function (map) {
      map.on('bayclick', function (b) { console.log('bay', b.code); });
      map.on('select', function (row) { console.log(row ? row.name + ' next: ' + (row.next ? row.next.item : '-') : 'none'); });
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<ul><li>You can also copy <code>src/icons.js</code> and <code>src/warehouse-map.js</code> next to your page and use <code>src="warehouse-map.js"</code>; keep <code>baseUrl</code> pointing at the server.</li><li>Sending data from the same page (for example from a scanner screen) is a plain <code>fetch</code>: <code>fetch(api + '/api/live', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ warehouse: 'W1', workers: [{ id: 'E-5', x: 12, y: 9.5 }] }) })</code>.</li><li>Open the file by double-click (<code>file://</code>) or from any web server: the server answers cross-origin calls (CORS) by default.</li></ul>

`,si:`


<p>Framework \u0DB1\u0DD0\u0DAD, build \u0DB4\u0DD2\u0DBA\u0DC0\u0DBB\u0D9A\u0DCA \u0DB1\u0DD0\u0DAD, <code>npm</code> \u0DB1\u0DD0\u0DAD: \u0D91\u0D9A HTML \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0D9A\u0DCA \u0DC3\u0DC4 scripts \u0D9C\u0DDC\u0DB1\u0DD4 \u0DAF\u0DD9\u0D9A. \u0DB8\u0DD9\u0DBA <code>examples/plain-html/index.html</code> \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DBA\u0DD2 (browser \u0D91\u0D9A\u0D9A load \u0D9A\u0DBB \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DC5\u0DCF). \u0D91\u0DC4\u0DD2 route line \u0DC3\u0DC4 drive mode \u0DC0\u0DBB\u0DCA\u0D9C\u0DBA \u0D85\u0DB1\u0DD4\u0DC0 \u0DB8\u0DCF\u0DBB\u0DD4 \u0D9A\u0DBB\u0DB1 drop-down \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA\u0DAF \u0D87\u0DAD.</p>
<pre data-lang="html" data-file="index.html"><code>&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="utf-8"&gt;
  &lt;meta name="viewport" content="width=device-width,initial-scale=1"&gt;
  &lt;title&gt;Warehouse map&lt;/title&gt;
  &lt;style&gt;html, body { height: 100%; margin: 0; } #map { height: 100%; }&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;div id="map"&gt;&lt;/div&gt;

  &lt;!-- the two files of the package; the server address is the only thing to change --&gt;
  &lt;script src="http://127.0.0.1:5173/src/icons.js"&gt;&lt;/script&gt;
  &lt;script src="http://127.0.0.1:5173/src/warehouse-map.js"&gt;&lt;/script&gt;
  &lt;script&gt;
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: 'http://127.0.0.1:5173',
      warehouse: 'W1',
      theme: 'auto',
      routeLine: true,
      drive: 'forklift'
    }).then(function (map) {
      map.on('bayclick', function (b) { console.log('bay', b.code); });
      map.on('select', function (row) { console.log(row ? row.name + ' next: ' + (row.next ? row.next.item : '-') : 'none'); });
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

<ul><li><code>src/icons.js</code> \u0DC3\u0DC4 <code>src/warehouse-map.js</code> \u0D94\u0DB6\u0DDA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0D85\u0DC3\u0DBD copy \u0D9A\u0DBB <code>src="warehouse-map.js"</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A; <code>baseUrl</code> server \u0D91\u0D9A\u0DA7 \u0DBA\u0DDC\u0DB8\u0DD4 \u0D9A\u0DBB \u0DAD\u0DB6\u0DB1\u0DCA\u0DB1.</li><li>\u0D91\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DD9\u0DB1\u0DCA\u0DB8 \u0DAF\u0DAD\u0DCA\u0DAD \u0DBA\u0DD0\u0DC0\u0DD3\u0DB8 (\u0D8B\u0DAF\u0DCF: scanner \u0DAD\u0DD2\u0DBB\u0DBA\u0D9A\u0DD2\u0DB1\u0DCA) \u0DC3\u0DBB\u0DBD <code>fetch</code> \u0D91\u0D9A\u0D9A\u0DD2: <code>fetch(api + '/api/live', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ warehouse: 'W1', workers: [{ id: 'E-5', x: 12, y: 9.5 }] }) })</code>.</li><li>\u0D9C\u0DDC\u0DB1\u0DD4\u0DC0 double-click \u0D9A\u0DBB (<code>file://</code>) \u0DC4\u0DDD \u0D95\u0DB1\u0DD1\u0DB8 web server \u0D91\u0D9A\u0D9A\u0DD2\u0DB1\u0DCA \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1: server \u0D91\u0D9A \u0DB4\u0DD9\u0DBB\u0DB1\u0DD2\u0DB8\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA cross-origin \u0D87\u0DB8\u0DAD\u0DD4\u0DB8\u0DCA (CORS) \u0DC0\u0DBD\u0DA7 \u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB\u0DD4 \u0DAF\u0DD9\u0DBA\u0DD2.</li></ul>
`}},nodejs:{id:"nodejs",cat:"integrate",title:{en:"Node.js without packages",si:"Packages \u0DB1\u0DD0\u0DAD\u0DD2 Node.js"},html:{en:`

<p>Two small files in <code>examples/node-http/</code>, using only what Node already has. <code>server.js</code> is a complete <b>Option B</b> backend (layout, fill, live stream with <code>heading</code> and <code>route</code>); <code>push.js</code> pushes positions to the package server. Both were run, and the map loaded from this backend with the route line and drive mode working.</p>

<pre data-lang="term"><code>> node examples/node-http/server.js 3200
backend on http://127.0.0.1:3200
# the map reads everything from it:
#   http://127.0.0.1:5173/?server=http://127.0.0.1:3200&amp;warehouse=W2
> node examples/node-http/push.js http://127.0.0.1:5173</code></pre>
<pre data-lang="js" data-file="server.js (the stream part)"><code>if (u.pathname === '/api/stream') {
  res.writeHead(200, { ...cors, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  const send = () =&gt; res.write('data: ' + JSON.stringify(buildSnapshot(code)) + '\\n\\n');
  send(); const timer = setInterval(send, 1000);
  req.on('close', () =&gt; clearInterval(timer));
  return;
}</code></pre>
`,si:`


<p><code>examples/node-http/</code> \u0DC4\u0DD2 \u0D9A\u0DD4\u0DA9\u0DCF \u0D9C\u0DDC\u0DB1\u0DD4 \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA, Node \u0DC4\u0DD2 \u0DAF\u0DD0\u0DB1\u0DA7\u0DB8\u0DAD\u0DCA \u0D87\u0DAD\u0DD2 \u0DAF\u0DDA \u0DB4\u0DB8\u0DAB\u0D9A\u0DCA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DBA\u0DD2. <code>server.js</code> \u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB <b>\u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4 B</b> backend \u0D91\u0D9A\u0D9A\u0DD2 (layout, fill, <code>heading</code> \u0DC3\u0DC4 <code>route</code> \u0DC3\u0DC4\u0DD2\u0DAD live stream); <code>push.js</code> package server \u0D91\u0D9A\u0DA7 \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1 push \u0D9A\u0DBB\u0DBA\u0DD2. \u0DAF\u0DD9\u0D9A\u0DB8 \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5\u0DCF, \u0DC3\u0DC4 route line \u0DC3\u0DC4 drive mode \u0DC0\u0DD0\u0DA9 \u0D9A\u0DBB\u0DB8\u0DD2\u0DB1\u0DCA \u0DB8\u0DD9\u0DB8 backend \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 load \u0DC0\u0DD4\u0DAB\u0DCF.</p>
<pre data-lang="term"><code>> node examples/node-http/server.js 3200
backend on http://127.0.0.1:3200
# the map reads everything from it:
#   http://127.0.0.1:5173/?server=http://127.0.0.1:3200&amp;warehouse=W2
> node examples/node-http/push.js http://127.0.0.1:5173</code></pre>
<pre data-lang="js" data-file="server.js (the stream part)"><code>if (u.pathname === '/api/stream') {
  res.writeHead(200, { ...cors, 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  const send = () =&gt; res.write('data: ' + JSON.stringify(buildSnapshot(code)) + '\\n\\n');
  send(); const timer = setInterval(send, 1000);
  req.on('close', () =&gt; clearInterval(timer));
  return;
}</code></pre>
`}},php:{id:"php",cat:"integrate",title:{en:"PHP without a framework",si:"Framework \u0DB1\u0DD0\u0DAD\u0DD2 PHP"},html:{en:`

<div class="warn"><span><b>Not run:</b> PHP is not installed on the machine where this package was built, so the files in <code>examples/php/</code> were written carefully from the PHP manual but never executed. The other examples (Node, Python, C#, React, Blazor, Razor Pages, plain HTML) were run.</span></div>
<p>Three small files do the three jobs. <b>1)</b> <code>index.php</code> is an ordinary PHP page that shows the map. <b>2)</b> <code>push.php</code> sends live positions to the package server with cURL. <b>3)</b> <code>backend.php</code> is the whole Option B backend in one file (run it with PHP's built-in server).</p>

<pre data-lang="php" data-file="index.php"><code>&lt;?php
$api  = getenv('WAREHOUSE_API') ?: 'http://127.0.0.1:5173';
$code = htmlspecialchars($_GET['warehouse'] ?? 'W1', ENT_QUOTES);
?&gt;
&lt;!doctype html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;&lt;meta charset="utf-8"&gt;&lt;title&gt;Warehouse&lt;/title&gt;&lt;style&gt;html,body,#map{height:100%;margin:0}&lt;/style&gt;&lt;/head&gt;
&lt;body&gt;
  &lt;div id="map"&gt;&lt;/div&gt;
  &lt;script src="&lt;?= htmlspecialchars($api, ENT_QUOTES) ?&gt;/src/icons.js"&gt;&lt;/script&gt;
  &lt;script src="&lt;?= htmlspecialchars($api, ENT_QUOTES) ?&gt;/src/warehouse-map.js"&gt;&lt;/script&gt;
  &lt;script&gt;
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: &lt;?= json_encode($api) ?&gt;,
      warehouse: &lt;?= json_encode($code) ?&gt;,
      theme: 'auto',
      routeLine: true,
      drive: 'forklift'
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<pre data-lang="php" data-file="push.php"><code>&lt;?php
$api = getenv('WAREHOUSE_API') ?: 'http://127.0.0.1:5173';
$key = getenv('API_KEY') ?: '';

for ($step = 0; ; $step++) {
    $ch = curl_init($api . '/api/live');
    $headers = ['Content-Type: application/json'];
    if ($key !== '') { $headers[] = 'X-Api-Key: ' . $key; }
    curl_setopt_array($ch, [
        CURLOPT_POST => true, CURLOPT_HTTPHEADER => $headers, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 3,
        CURLOPT_POSTFIELDS => json_encode(['warehouse' =&gt; 'W1', 'vehicles' =&gt; [
            ['id' =&gt; 'FL-77', 'type' =&gt; 'forklift', 'x' =&gt; 40 + $step % 20, 'y' =&gt; 18.5, 'status' =&gt; 'to-pick', 'label' =&gt; 12],
        ]]),
    ]);
    curl_exec($ch);
    if (curl_getinfo($ch, CURLINFO_HTTP_CODE) !== 200) { fwrite(STDERR, "push failed\\n"); }
    curl_close($ch);
    sleep(1);
}</code></pre>
<pre data-lang="term"><code>> php examples/php/push.php                          # keep it running
> php -S 127.0.0.1:3300 examples/php/backend.php     # Option B: your own three endpoints
# map: http://127.0.0.1:5173/?server=http://127.0.0.1:3300&amp;warehouse=W1</code></pre>
<p><code>backend.php</code> answers <code>/api/layout</code>, <code>/api/fill</code> and <code>/api/stream</code> (Server-Sent Events: <code>header('Content-Type: text/event-stream')</code>, then <code>echo "data: ...\\n\\n"; flush(); sleep(1);</code> in a loop). Behind Apache or nginx switch output buffering off for that route.</p>

`,si:`

<div class="warn"><span><b>\u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DB1\u0DDC\u0D9A\u0DC5\u0DCF:</b> \u0DB8\u0DD9\u0DB8 package \u0D91\u0D9A \u0DC3\u0DCF\u0DAF\u0DB1 \u0DBA\u0DB1\u0DCA\u0DAD\u0DCA\u200D\u0DBB\u0DBA\u0DDA PHP install \u0D9A\u0DBB \u0DB1\u0DD0\u0DAD, \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF <code>examples/php/</code> \u0DC4\u0DD2 \u0D9C\u0DDC\u0DB1\u0DD4 PHP \u0D85\u0DAD\u0DCA\u0DB4\u0DDC\u0DAD \u0D85\u0DB1\u0DD4\u0DC0 \u0DB4\u0DCA\u200D\u0DBB\u0DC0\u0DDA\u0DC1\u0DB8\u0DD9\u0DB1\u0DCA \u0DBD\u0DD2\u0DBA\u0DD6 \u0DB1\u0DB8\u0DD4\u0DAD\u0DCA \u0D9A\u0DC0\u0DAF\u0DCF\u0DC0\u0DAD\u0DCA \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DB1\u0DDC\u0D9A\u0DC5\u0DCF. \u0D85\u0DB1\u0DD9\u0D9A\u0DCA \u0D8B\u0DAF\u0DCF\u0DC4\u0DBB\u0DAB (Node, Python, C#, React, Blazor, Razor Pages, \u0DC3\u0DBB\u0DBD HTML) \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DC5\u0DCF.</span></div>

<p>\u0D9A\u0DD4\u0DA9\u0DCF \u0D9C\u0DDC\u0DB1\u0DD4 \u0DAD\u0DD4\u0DB1\u0D9A\u0DD2\u0DB1\u0DCA \u0DC0\u0DD0\u0DA9 \u0DAD\u0DD4\u0DB1 \u0D9A\u0DBB\u0DBA\u0DD2. <b>1)</b> <code>index.php</code> \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 \u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA PHP \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0D9A\u0DD2. <b>2)</b> <code>push.php</code> cURL \u0DC3\u0DB8\u0D9F \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1 package server \u0D91\u0D9A\u0DA7 \u0DBA\u0DC0\u0DBA\u0DD2. <b>3)</b> <code>backend.php</code> \u0D91\u0D9A \u0D9C\u0DDC\u0DB1\u0DD4\u0DC0\u0D9A \u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB \u0DC0\u0DD2\u0D9A\u0DBD\u0DCA\u0DB4 B backend \u0D91\u0D9A\u0DBA\u0DD2 (PHP \u0DC4\u0DD2 \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA server \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1).</p>
<pre data-lang="php" data-file="index.php"><code>&lt;?php
$api  = getenv('WAREHOUSE_API') ?: 'http://127.0.0.1:5173';
$code = htmlspecialchars($_GET['warehouse'] ?? 'W1', ENT_QUOTES);
?&gt;
&lt;!doctype html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;&lt;meta charset="utf-8"&gt;&lt;title&gt;Warehouse&lt;/title&gt;&lt;style&gt;html,body,#map{height:100%;margin:0}&lt;/style&gt;&lt;/head&gt;
&lt;body&gt;
  &lt;div id="map"&gt;&lt;/div&gt;
  &lt;script src="&lt;?= htmlspecialchars($api, ENT_QUOTES) ?&gt;/src/icons.js"&gt;&lt;/script&gt;
  &lt;script src="&lt;?= htmlspecialchars($api, ENT_QUOTES) ?&gt;/src/warehouse-map.js"&gt;&lt;/script&gt;
  &lt;script&gt;
    WarehouseMap.mount(document.getElementById('map'), {
      baseUrl: &lt;?= json_encode($api) ?&gt;,
      warehouse: &lt;?= json_encode($code) ?&gt;,
      theme: 'auto',
      routeLine: true,
      drive: 'forklift'
    });
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
<pre data-lang="php" data-file="push.php"><code>&lt;?php
$api = getenv('WAREHOUSE_API') ?: 'http://127.0.0.1:5173';
$key = getenv('API_KEY') ?: '';

for ($step = 0; ; $step++) {
    $ch = curl_init($api . '/api/live');
    $headers = ['Content-Type: application/json'];
    if ($key !== '') { $headers[] = 'X-Api-Key: ' . $key; }
    curl_setopt_array($ch, [
        CURLOPT_POST => true, CURLOPT_HTTPHEADER => $headers, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 3,
        CURLOPT_POSTFIELDS => json_encode(['warehouse' =&gt; 'W1', 'vehicles' =&gt; [
            ['id' =&gt; 'FL-77', 'type' =&gt; 'forklift', 'x' =&gt; 40 + $step % 20, 'y' =&gt; 18.5, 'status' =&gt; 'to-pick', 'label' =&gt; 12],
        ]]),
    ]);
    curl_exec($ch);
    if (curl_getinfo($ch, CURLINFO_HTTP_CODE) !== 200) { fwrite(STDERR, "push failed\\n"); }
    curl_close($ch);
    sleep(1);
}</code></pre>
<pre data-lang="term"><code>> php examples/php/push.php                          # keep it running
> php -S 127.0.0.1:3300 examples/php/backend.php     # Option B: your own three endpoints
# map: http://127.0.0.1:5173/?server=http://127.0.0.1:3300&amp;warehouse=W1</code></pre>

<p><code>backend.php</code> <code>/api/layout</code>, <code>/api/fill</code> \u0DC3\u0DC4 <code>/api/stream</code> \u0DC0\u0DBD\u0DA7 \u0DB4\u0DD2\u0DC5\u0DD2\u0DAD\u0DD4\u0DBB\u0DD4 \u0DAF\u0DD9\u0DBA\u0DD2 (Server-Sent Events: <code>header('Content-Type: text/event-stream')</code>, \u0D89\u0DB1\u0DCA\u0DB4\u0DC3\u0DD4 loop \u0D91\u0D9A\u0D9A <code>echo "data: ...\\n\\n"; flush(); sleep(1);</code>). Apache \u0DC4\u0DDD nginx \u0DB4\u0DD2\u0DA7\u0DD4\u0DB4\u0DC3 \u0D91\u0DB8 route \u0D91\u0D9A \u0DC3\u0DB3\u0DC4\u0DCF output buffering off \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1.</p>
`}},designer:{id:"designer",cat:"tools",title:{en:"Warehouse designer (sizes, racks, routes, live preview)",si:"Warehouse designer (\u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB, racks, routes, \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 preview)"},html:{en:`

<p>A page to <b>design a warehouse and see it change live</b>. Type the sizes and the plan redraws at once; drag a rack with the mouse; check it on the real map; download the JSON. Open it from the package server at <code>/designer/</code> (the box below is that page).</p>

<div class="designer-frame"><iframe src="../designer/" title="Warehouse designer" loading="lazy"></iframe></div>
<h3><span>What it shows and edits</span></h3>
<table><tr><th><span>Tab / panel</span></th><th><span>What you do</span></th></tr>
<tr><td><b>1. Warehouse</b></td><td><span>Code, name, floor, width and depth in metres, shape (rectangle, L-shape with the cut-out size and corner, or <b>any outline you pass</b>). The plan shows both dimension lines and the floor area.</span></td></tr>
<tr><td><b>2. Bin, shelf and bay sizes</b></td><td><span>Bin width / depth / height in cm, shelf step and base clearance. With "bay from bin" the bay is 2 bins wide x 1 bin deep, so the rack sizes follow the bin size.</span></td></tr>
<tr><td><b>3. Racks</b></td><td><span>Add, duplicate, delete; design (pallet, bulk, shelf, cold), position, bays across and deep. Drag in the plan. The selected rack shows its width, depth and one bay size.</span></td></tr>
<tr><td><b>4. Routes (aisles)</b></td><td><span>Add horizontal or vertical aisles and edit their end points. Each is drawn as two roads: go (dashed) and come (solid).</span></td></tr>
<tr><td><b>5. Gates</b></td><td><span>IN / OUT, which wall, where along the wall.</span></td></tr>
<tr><td><b>Plan with sizes</b></td><td><span>The design with dimension lines, rack names with size and bay count, aisle lengths, gates, and warnings (overlap, outside the walls, too close to a road).</span></td></tr>
<tr><td><b>Map preview</b></td><td><span>The same design on the real map library (roads, gates, racks) - exactly what your page will show.</span></td></tr>
<tr><td><b>Rack side view</b></td><td><span>Front and side drawing of one bay: 4 shelves x 2 bins with bin, shelf-step, bay, depth and total height in cm.</span></td></tr>
<tr><td><b>JSON</b></td><td><span>The finished warehouse object, to copy or download, and to import again. It is valid for <code>WarehouseMap.mount(el, { data })</code>.</span></td></tr></table>
<h3><span>Any warehouse shape (you pass the corner points)</span></h3>
<p>Warehouses are not always rectangles. Choose <b>Shape: Custom outline</b>, pick a preset (T, U, cross, step, octagon, trapezoid) or type your own corner points, clockwise, in metres: <code>0,0 60,0 60,22 40,22 40,40 0,40</code>. The width and depth follow the outline, the area is worked out, and the checks tell you which racks fall outside the walls. You can also pass the shape without touching the page:</p>

<pre data-lang="js"><code>// in the address
/designer/?outline=0,0;60,0;60,22;40,22;40,40;0,40&amp;name=U%20hall&amp;code=U1

// from code (the page exposes window.designer)
designer.setOutline([[0,0],[60,0],[60,22],[40,22],[40,40],[0,40]]);   // or the same as a string "0,0 60,0 ..."
const warehouse = designer.build();          // outline, size, area, racks, aisles, gates ... as JSON</code></pre>
<p>In the JSON the shape is the <code>outline</code> list of <code>[x, y]</code> points. The map library draws any outline you give it, so the exported object works with <code>WarehouseMap.mount(el, { data })</code> as it is. Load an existing warehouse with an irregular outline (<b>JSON</b> tab, Import) and it opens as a custom shape.</p>

<div class="note"><span>The map draws every bay with 4 shelves x 2 bins, so those numbers are fixed in the designer. What it does <b>not</b> create: stock, items, parking, rest rooms, packing stations or cart stands (use <code>scripts/generate-data.js</code> for the complete package data). The design is saved in your browser (<code>localStorage</code>); right-click "Load sample" loads the small sample warehouse W2 to edit.</span></div>
<p><a href="../designer/" target="_blank" rel="noopener"><span>Open the designer in its own page</span></a></p>
`,si:`


<p><b>\u0D9C\u0DB6\u0DA9\u0DCF\u0DC0\u0D9A\u0DCA \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA \u0D9A\u0DBB \u0D91\u0DBA \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3\u0DC0 \u0DC0\u0DD9\u0DB1\u0DC3\u0DCA \u0DC0\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA \u0DB6\u0DBD\u0DB1</b> \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0D9A\u0DCA. \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB \u0DA7\u0DBA\u0DD2\u0DB4\u0DCA \u0D9A\u0DC5 \u0DC0\u0DD2\u0DA7 \u0DC3\u0DD0\u0DBD\u0DD0\u0DC3\u0DCA\u0DB8 \u0D91\u0D9A\u0DC0\u0DBB\u0DB8 \u0DB1\u0DD0\u0DC0\u0DAD \u0D87\u0DB3\u0DDA; rack \u0D91\u0D9A\u0D9A\u0DCA mouse \u0D91\u0D9A\u0DD9\u0DB1\u0DCA \u0D87\u0DAF\u0D9C\u0DD9\u0DB1 \u0DBA\u0DB1\u0DCA\u0DB1; \u0DC3\u0DD0\u0DB6\u0DD1 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DDA \u0DB4\u0DBB\u0DD3\u0D9A\u0DCA\u0DC2\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1; JSON download \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0D91\u0DBA package server \u0D91\u0D9A\u0DDA <code>/designer/</code> \u0DC4\u0DD2\u0DAF\u0DD3 \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1 (\u0DB4\u0DC4\u0DAD \u0D9A\u0DDC\u0DA7\u0DD4\u0DC0 \u0D91\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DBA\u0DD2).</p>
<div class="designer-frame"><iframe src="../designer/" title="Warehouse designer" loading="lazy"></iframe></div>
<h3><span>\u0D91\u0DBA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 \u0DC3\u0DC4 \u0DC3\u0D82\u0DC3\u0DCA\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DBB\u0DB1 \u0DAF\u0DDA</span></h3>
<table><tr><th><span>Tab / panel</span></th><th><span>\u0D94\u0DB6 \u0D9A\u0DBB\u0DB1 \u0DAF\u0DDA</span></th></tr>
<tr><td><b>1. Warehouse</b></td><td><span>\u0D9A\u0DDA\u0DAD\u0DBA, \u0DB1\u0DB8, \u0DAD\u0DA7\u0DCA\u0DA7\u0DD4\u0DC0, \u0DB4\u0DC5\u0DBD \u0DC3\u0DC4 \u0D9C\u0DD0\u0DB9\u0DD4\u0DBB \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA, \u0DC4\u0DD0\u0DA9\u0DBA (\u0DC3\u0DD8\u0DA2\u0DD4\u0D9A\u0DDD\u0DAB\u0DCF\u0DC3\u0DCA\u200D\u0DBB\u0DBA \u0DC4\u0DDD \u0D9A\u0DB4\u0DCF \u0D89\u0DC0\u0DAD\u0DCA \u0D9A\u0DC5 \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA \u0DC3\u0DC4 \u0D9A\u0DDC\u0DB1 \u0DC3\u0DC4\u0DD2\u0DAD L-\u0DC4\u0DD0\u0DA9\u0DBA). \u0DC3\u0DD0\u0DBD\u0DD0\u0DC3\u0DCA\u0DB8 \u0DB8\u0DCF\u0DB1 \u0DBB\u0DDA\u0D9B\u0DCF \u0DAF\u0DD9\u0D9A\u0DB8 \u0DC3\u0DC4 \u0DB6\u0DD2\u0DB8\u0DCA \u0DC0\u0DBB\u0DCA\u0D9C\u0DB5\u0DBD\u0DBA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2.</span></td></tr>
<tr><td><b>2. Bin, shelf and bay sizes</b></td><td><span>Bin \u0DB4\u0DC5\u0DBD / \u0D9C\u0DD0\u0DB9\u0DD4\u0DBB / \u0D8B\u0DC3 cm \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA, shelf \u0DB4\u0DD2\u0DBA\u0DC0\u0DBB \u0DC3\u0DC4 \u0DB4\u0DCF\u0DAF\u0D9A \u0DB4\u0DBB\u0DAD\u0DBB\u0DBA. "bay from bin" \u0DC3\u0DB8\u0D9F bay \u0D91\u0D9A bins 2\u0D9A\u0DCA \u0DB4\u0DC5\u0DBD x bin 1\u0D9A\u0DCA \u0D9C\u0DD0\u0DB9\u0DD4\u0DBB\u0DD4 \u0DC0\u0DDA, \u0D92 \u0DB1\u0DD2\u0DC3\u0DCF rack \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB bin \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA \u0D85\u0DB1\u0DD4\u0D9C\u0DB8\u0DB1\u0DBA \u0D9A\u0DBB\u0DBA\u0DD2.</span></td></tr>
<tr><td><b>3. Racks</b></td><td><span>\u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1, duplicate, \u0DB8\u0D9A\u0DB1\u0DCA\u0DB1; \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA (pallet, bulk, shelf, cold), \u0DC3\u0DCA\u0DAE\u0DCF\u0DB1\u0DBA, \u0DC4\u0DBB\u0DC4\u0DCF \u0DC3\u0DC4 \u0D9C\u0DD0\u0DB9\u0DD4\u0DBB\u0DA7 bays. \u0DC3\u0DD0\u0DBD\u0DD0\u0DC3\u0DCA\u0DB8\u0DDA \u0D87\u0DAF\u0D9C\u0DB1\u0DCA\u0DB1. \u0DAD\u0DDD\u0DBB\u0DCF\u0D9C\u0DAD\u0DCA rack \u0D91\u0D9A \u0D91\u0DC4\u0DD2 \u0DB4\u0DC5\u0DBD, \u0D9C\u0DD0\u0DB9\u0DD4\u0DBB \u0DC3\u0DC4 \u0D91\u0D9A bay \u0D91\u0D9A\u0D9A \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2.</span></td></tr>
<tr><td><b>4. Routes (aisles)</b></td><td><span>\u0DAD\u0DD2\u0DBB\u0DC3\u0DCA \u0DC4\u0DDD \u0DC3\u0DD2\u0DBB\u0DC3\u0DCA aisles \u0D91\u0D9A\u0DAD\u0DD4 \u0D9A\u0DBB \u0D92\u0DC0\u0DCF\u0DBA\u0DDA \u0D85\u0D9C \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA \u0DC3\u0D82\u0DC3\u0DCA\u0D9A\u0DBB\u0DAB\u0DBA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1. \u0DC4\u0DD0\u0DB8 \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DAF\u0DD9\u0D9A\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 \u0D87\u0DB3\u0DDA: go (dashed) \u0DC3\u0DC4 come (solid).</span></td></tr>
<tr><td><b>5. Gates</b></td><td><span>IN / OUT, \u0D9A\u0DD4\u0DB8\u0DB1 \u0DB6\u0DD2\u0DAD\u0DCA\u0DAD\u0DD2\u0DBA\u0DDA, \u0DB6\u0DD2\u0DAD\u0DCA\u0DAD\u0DD2\u0DBA \u0DAF\u0DD2\u0D9C\u0DDA \u0D9A\u0DDC\u0DAD\u0DD0\u0DB1\u0DAF.</span></td></tr>
<tr><td><b>Plan with sizes</b></td><td><span>\u0DB8\u0DCF\u0DB1 \u0DBB\u0DDA\u0D9B\u0DCF, \u0DB4\u0DCA\u200D\u0DBB\u0DB8\u0DCF\u0DAB\u0DBA \u0DC3\u0DC4 bay \u0D9C\u0DAB\u0DB1 \u0DC3\u0DB8\u0D9F rack \u0DB1\u0DB8\u0DCA, aisle \u0DAF\u0DD2\u0D9C, gates, \u0DC3\u0DC4 \u0D85\u0DC0\u0DC0\u0DCF\u0DAF (\u0D85\u0DAD\u0DD2\u0DA0\u0DCA\u0DA1\u0DCF\u0DAF\u0DB1\u0DBA, \u0DB6\u0DD2\u0DAD\u0DCA\u0DAD\u0DD2 \u0DB4\u0DD2\u0DA7\u0DAD, \u0DB4\u0DCF\u0DBB\u0D9A\u0DA7 \u0D89\u0DAD\u0DCF \u0DC5\u0D9F) \u0DC3\u0DC4\u0DD2\u0DAD \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA.</span></td></tr>
<tr><td><b>Map preview</b></td><td><span>\u0DC3\u0DD0\u0DB6\u0DD1 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0DCA library \u0D91\u0D9A\u0DDA \u0D91\u0DB8 \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA\u0DB8 (\u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA, gates, racks) - \u0D94\u0DB6\u0DDA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DB1 \u0DAF\u0DDA \u0DC4\u0DBB\u0DD2\u0DBA\u0DA7\u0DB8.</span></td></tr>
<tr><td><b>Rack side view</b></td><td><span>\u0D91\u0D9A bay \u0D91\u0D9A\u0D9A \u0D89\u0DAF\u0DD2\u0DBB\u0DD2 \u0DC3\u0DC4 \u0DB4\u0DD0\u0DAD\u0DD2 \u0DBB\u0DD6\u0DB4\u0DBA: bin, shelf-step, bay, \u0D9C\u0DD0\u0DB9\u0DD4\u0DBB \u0DC3\u0DC4 \u0DB8\u0DD4\u0DC5\u0DD4 \u0D8B\u0DC3 cm \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DC3\u0DC4\u0DD2\u0DAD shelves 4 x bins 2.</span></td></tr>
<tr><td><b>JSON</b></td><td><span>\u0D85\u0DC0\u0DC3\u0DB1\u0DCA \u0D9A\u0DC5 warehouse object \u0D91\u0D9A, copy \u0DC4\u0DDD download \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7, \u0DC3\u0DC4 \u0DB1\u0DD0\u0DC0\u0DAD import \u0D9A\u0DD2\u0DBB\u0DD3\u0DB8\u0DA7. \u0D91\u0DBA <code>WarehouseMap.mount(el, { data })</code> \u0DC3\u0DB3\u0DC4\u0DCF \u0DC0\u0DBD\u0D82\u0D9C\u0DD4\u0DBA\u0DD2.</span></td></tr></table>
<h3><span>\u0D95\u0DB1\u0DD1\u0DB8 \u0D9C\u0DB6\u0DA9\u0DCF \u0DC4\u0DD0\u0DA9\u0DBA\u0D9A\u0DCA (\u0D94\u0DB6 \u0D9A\u0DDC\u0DB1\u0DCA \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA \u0DAF\u0DD9\u0DBA\u0DD2)</span></h3>

<p>\u0D9C\u0DB6\u0DA9\u0DCF \u0DC3\u0DD1\u0DB8 \u0DC0\u0DD2\u0DA7\u0DB8 \u0DC3\u0DD8\u0DA2\u0DD4\u0D9A\u0DDD\u0DAB\u0DCF\u0DC3\u0DCA\u200D\u0DBB \u0DB1\u0DDC\u0DC0\u0DDA. <b>Shape: Custom outline</b> \u0DAD\u0DDD\u0DBB\u0DCF, preset \u0D91\u0D9A\u0D9A\u0DCA (T, U, cross, step, octagon, trapezoid) \u0DAD\u0DDD\u0DBB\u0DB1\u0DCA\u0DB1, \u0DB1\u0DD0\u0DAD\u0DCA\u0DB1\u0DB8\u0DCA \u0D94\u0DB6\u0DDA\u0DB8 \u0D9A\u0DDC\u0DB1\u0DCA \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA, \u0D94\u0DBB\u0DBD\u0DDD\u0DC3\u0DD4 \u0DAF\u0DD2\u0DC1\u0DCF\u0DC0\u0DA7, \u0DB8\u0DD3\u0DA7\u0DBB\u0DCA \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0DA7\u0DBA\u0DD2\u0DB4\u0DCA \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1: <code>0,0 60,0 60,22 40,22 40,40 0,40</code>. \u0DB4\u0DC5\u0DBD \u0DC3\u0DC4 \u0D9C\u0DD0\u0DB9\u0DD4\u0DBB outline \u0D91\u0D9A \u0D85\u0DB1\u0DD4\u0DC0 \u0DBA\u0DB1 \u0D85\u0DAD\u0DBB \u0DC0\u0DBB\u0DCA\u0D9C \u0DB5\u0DBD\u0DBA \u0D9C\u0DAB\u0DB1\u0DBA \u0DC0\u0DDA, \u0DC3\u0DC4 \u0DB6\u0DD2\u0DAD\u0DCA\u0DAD\u0DD2 \u0DB4\u0DD2\u0DA7\u0DAD \u0DC0\u0DD0\u0DA7\u0DD9\u0DB1 racks checks \u0DC0\u0DBD\u0DD2\u0DB1\u0DCA \u0D9A\u0DD2\u0DBA\u0DBA\u0DD2. \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DC3\u0DCA\u0DB4\u0DBB\u0DCA\u0DC1 \u0DB1\u0DDC\u0D9A\u0DBB \u0DC4\u0DD0\u0DA9\u0DBA \u0DBD\u0DB6\u0DCF \u0DAF\u0DD2\u0DBA \u0DC4\u0DD0\u0D9A:</p>
<pre data-lang="js"><code>// in the address
/designer/?outline=0,0;60,0;60,22;40,22;40,40;0,40&amp;name=U%20hall&amp;code=U1

// from code (the page exposes window.designer)
designer.setOutline([[0,0],[60,0],[60,22],[40,22],[40,40],[0,40]]);   // or the same as a string "0,0 60,0 ..."
const warehouse = designer.build();          // outline, size, area, racks, aisles, gates ... as JSON</code></pre>

<p>JSON \u0DC0\u0DBD \u0DC4\u0DD0\u0DA9\u0DBA <code>[x, y]</code> \u0DBD\u0D9A\u0DCA\u0DC2\u0DCA\u200D\u0DBA\u0DC0\u0DBD <code>outline</code> \u0DBD\u0DD0\u0DBA\u0DD2\u0DC3\u0DCA\u0DAD\u0DD4\u0DC0\u0DBA\u0DD2. \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 library \u0D91\u0D9A \u0D94\u0DB6 \u0DAF\u0DD9\u0DB1 \u0D95\u0DB1\u0DD1\u0DB8 outline \u0D91\u0D9A\u0D9A\u0DCA \u0D85\u0DB3\u0DD2\u0DBA\u0DD2, \u0D91\u0DB6\u0DD0\u0DC0\u0DD2\u0DB1\u0DCA \u0DB1\u0DD2\u0DBB\u0DCA\u0DBA\u0DCF\u0DAD \u0D9A\u0DC5 object \u0D91\u0D9A <code>WarehouseMap.mount(el, { data })</code> \u0DC3\u0DB8\u0D9F \u0D91\u0DBD\u0DD9\u0DC3\u0DB8 \u0DC0\u0DD0\u0DA9 \u0D9A\u0DBB\u0DBA\u0DD2. \u0D85\u0DC3\u0DB8\u0DCF\u0DB1 outline \u0D91\u0D9A\u0D9A\u0DCA \u0D87\u0DAD\u0DD2 \u0DB4\u0DC0\u0DAD\u0DD2\u0DB1 warehouse \u0D91\u0D9A\u0D9A\u0DCA (<b>JSON</b> tab, Import) \u0DB4\u0DD6\u0DBB\u0DAB\u0DBA \u0D9A\u0DC5 \u0DC0\u0DD2\u0DA7 \u0D91\u0DBA custom \u0DC4\u0DD0\u0DA9\u0DBA\u0D9A\u0DCA \u0DBD\u0DD9\u0DC3 \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0DC0\u0DDA.</p>
<div class="note"><span>\u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8 \u0DC4\u0DD0\u0DB8 bay \u0D91\u0D9A\u0D9A\u0DCA\u0DB8 shelves 4 x bins 2 \u0DC3\u0DB8\u0D9F \u0D85\u0DB3\u0DD2\u0DB1 \u0DB1\u0DD2\u0DC3\u0DCF designer \u0DC4\u0DD2 \u0D91\u0DB8 \u0D85\u0D82\u0D9A \u0DC3\u0DCA\u0DAE\u0DD2\u0DBB\u0DBA\u0DD2. \u0D91\u0DBA <b>\u0DB1\u0DDC\u0DC3\u0DCF\u0DAF\u0DB1</b> \u0DAF\u0DDA: \u0DAD\u0DDC\u0D9C\u0DBA, items, parking, rest rooms, packing stations \u0DC4\u0DDD cart stands (\u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB package \u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DB3\u0DC4\u0DCF <code>scripts/generate-data.js</code> \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DCF \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1). \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA \u0D94\u0DB6\u0DDA browser \u0D91\u0D9A\u0DDA (<code>localStorage</code>) \u0DC3\u0DD4\u0DBB\u0DD0\u0D9A\u0DDA; "Load sample" right-click \u0D9A\u0DC5 \u0DC0\u0DD2\u0DA7 \u0DC3\u0D82\u0DC3\u0DCA\u0D9A\u0DBB\u0DAB\u0DBA\u0DA7 \u0D9A\u0DD4\u0DA9\u0DCF W2 sample \u0D9C\u0DB6\u0DA9\u0DCF\u0DC0 load \u0DC0\u0DDA.</span></div>
<p><a href="../designer/" target="_blank" rel="noopener"><span>Designer \u0D91\u0D9A \u0DAD\u0DB8\u0DB1\u0DCA\u0D9C\u0DDA\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0D9A \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1</span></a></p>
`}}}};var fn=[{code:"en",name:"English",full:!0},{code:"si",name:"\u0DC3\u0DD2\u0D82\u0DC4\u0DBD",full:!0},{code:"ta",name:"\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD",full:!1},{code:"hi",name:"\u0939\u093F\u0928\u094D\u0926\u0940",full:!1}],od={en:{docs:"Documentation",search:"Search the documentation",noResults:"Nothing found for",home:"Home",onThisPage:"On this page",prev:"Previous",next:"Next",theme:"Theme",light:"Light",dark:"Dark",auto:"Auto",language:"Language",designer:"Designer",tryDesigner:"Open the designer",getStarted:"Get started",liveDemo:"Live map",heroTitle:"Warehouse Map",heroText:"An embeddable warehouse map: racks, bays, bins, live forklifts, robots, employees and carts on real roads, with picking, packing, route lines and a drive mode. Plain JavaScript, no dependencies.",popular:"Popular pages",copy:"Copy",notTranslated:"This page is not translated into {lang} yet. It is shown in English.",menu:"Menu",footer:"Warehouse Map Provider documentation",fullLang:"Complete",partLang:"Partly translated",pages:"pages",skip:"Skip to content",jump:"Open"},si:{docs:"\u0DBD\u0DDA\u0D9B\u0DB1\u0DBA",search:"\u0DBD\u0DDA\u0D9B\u0DB1\u0DBA\u0DDA \u0DC3\u0DDC\u0DBA\u0DB1\u0DCA\u0DB1",noResults:"\u0D9A\u0DD2\u0DC3\u0DD2\u0DC0\u0D9A\u0DCA \u0DC4\u0DB8\u0DD4 \u0DB1\u0DDC\u0DC0\u0DD3\u0DBA:",home:"\u0DB8\u0DD4\u0DBD\u0DCA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0",onThisPage:"\u0DB8\u0DD9\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DDA",prev:"\u0DB4\u0DD9\u0DBB",next:"\u0D8A\u0DC5\u0D9F",theme:"Theme",light:"Light",dark:"Dark",auto:"Auto",language:"\u0DB7\u0DCF\u0DC2\u0DCF\u0DC0",designer:"Designer",tryDesigner:"Designer \u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1",getStarted:"\u0D86\u0DBB\u0DB8\u0DCA\u0DB7 \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1",liveDemo:"\u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8",heroTitle:"Warehouse Map",heroText:"\u0D94\u0DB6\u0DDA \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0\u0DA7 \u0D87\u0DAD\u0DD4\u0DC5\u0DAD\u0DCA \u0D9A\u0DC5 \u0DC4\u0DD0\u0D9A\u0DD2 \u0D9C\u0DB6\u0DA9\u0DCF \u0DC3\u0DD2\u0DAD\u0DD2\u0DBA\u0DB8\u0D9A\u0DCA: racks, bays, bins, \u0DC3\u0DD0\u0DB6\u0DD1 \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA \u0DB8\u0DAD \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3 forklifts, robots, \u0DC3\u0DDA\u0DC0\u0D9A\u0DBA\u0DB1\u0DCA \u0DC3\u0DC4 carts, picking, packing, route lines \u0DC3\u0DC4 drive mode \u0DC3\u0DB8\u0D9F. \u0DC3\u0DCF\u0DB8\u0DCF\u0DB1\u0DCA\u200D\u0DBA JavaScript, dependencies \u0DB1\u0DD0\u0DAD.",popular:"\u0DA2\u0DB1\u0DB4\u0DCA\u200D\u0DBB\u0DD2\u0DBA \u0DB4\u0DD2\u0DA7\u0DD4",copy:"\u0DB4\u0DD2\u0DA7\u0DB4\u0DAD\u0DCA",notTranslated:"\u0DB8\u0DD9\u0DB8 \u0DB4\u0DD2\u0DA7\u0DD4\u0DC0 \u0DAD\u0DC0\u0DB8 {lang} \u0DB7\u0DCF\u0DC2\u0DCF\u0DC0\u0DA7 \u0DB4\u0DBB\u0DD2\u0DC0\u0DBB\u0DCA\u0DAD\u0DB1\u0DBA \u0D9A\u0DBB \u0DB1\u0DD0\u0DAD. \u0D91\u0DBA \u0D89\u0D82\u0D9C\u0DCA\u200D\u0DBB\u0DD3\u0DC3\u0DD2\u0DBA\u0DD9\u0DB1\u0DCA \u0DB4\u0DD9\u0DB1\u0DCA\u0DC0\u0DBA\u0DD2.",menu:"Menu",footer:"Warehouse Map Provider \u0DBD\u0DDA\u0D9B\u0DB1\u0DBA",fullLang:"\u0DC3\u0DB8\u0DCA\u0DB4\u0DD6\u0DBB\u0DCA\u0DAB",partLang:"\u0D85\u0DBB\u0DCA\u0DB0 \u0DC0\u0DC1\u0DBA\u0DD9\u0DB1\u0DCA \u0DB4\u0DBB\u0DD2\u0DC0\u0DBB\u0DCA\u0DAD\u0DB1\u0DBA",pages:"\u0DB4\u0DD2\u0DA7\u0DD4",skip:"\u0D85\u0DB1\u0DCA\u0DAD\u0DBB\u0DCA\u0D9C\u0DAD\u0DBA\u0DA7 \u0DB4\u0DB1\u0DD2\u0DB1\u0DCA\u0DB1",jump:"\u0DC0\u0DD2\u0DC0\u0DD8\u0DAD \u0D9A\u0DBB\u0DB1\u0DCA\u0DB1"},ta:{docs:"\u0B86\u0BB5\u0BA3\u0BAE\u0BCD",search:"\u0B86\u0BB5\u0BA3\u0BA4\u0BCD\u0BA4\u0BBF\u0BB2\u0BCD \u0BA4\u0BC7\u0B9F\u0BC1\u0B99\u0BCD\u0B95\u0BB3\u0BCD",noResults:"\u0B8E\u0BA4\u0BC1\u0BB5\u0BC1\u0BAE\u0BCD \u0B95\u0BBF\u0B9F\u0BC8\u0B95\u0BCD\u0B95\u0BB5\u0BBF\u0BB2\u0BCD\u0BB2\u0BC8:",home:"\u0BAE\u0BC1\u0B95\u0BAA\u0BCD\u0BAA\u0BC1",onThisPage:"\u0B87\u0BA8\u0BCD\u0BA4\u0BAA\u0BCD \u0BAA\u0B95\u0BCD\u0B95\u0BA4\u0BCD\u0BA4\u0BBF\u0BB2\u0BCD",prev:"\u0BAE\u0BC1\u0BA8\u0BCD\u0BA4\u0BC8\u0BAF\u0BA4\u0BC1",next:"\u0B85\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BA4\u0BC1",theme:"Theme",light:"Light",dark:"Dark",auto:"Auto",language:"\u0BAE\u0BCA\u0BB4\u0BBF",designer:"Designer",tryDesigner:"Designer-\u0B90\u0BA4\u0BCD \u0BA4\u0BBF\u0BB1\u0B95\u0BCD\u0B95\u0BB5\u0BC1\u0BAE\u0BCD",getStarted:"\u0BA4\u0BCA\u0B9F\u0B99\u0BCD\u0B95\u0BC1\u0B99\u0BCD\u0B95\u0BB3\u0BCD",liveDemo:"\u0BA8\u0BC7\u0BB0\u0B9F\u0BBF \u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD",heroTitle:"Warehouse Map",heroText:"\u0B89\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0BAA\u0B95\u0BCD\u0B95\u0BA4\u0BCD\u0BA4\u0BBF\u0BB2\u0BCD \u0B9A\u0BC7\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0B95\u0BCD\u0B95\u0BC2\u0B9F\u0BBF\u0BAF \u0B95\u0BBF\u0B9F\u0B99\u0BCD\u0B95\u0BC1 \u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD: racks, bays, bins, \u0B89\u0BA3\u0BCD\u0BAE\u0BC8\u0BAF\u0BBE\u0BA9 \u0B9A\u0BBE\u0BB2\u0BC8\u0B95\u0BB3\u0BBF\u0BB2\u0BCD \u0BA8\u0BC7\u0BB0\u0B9F\u0BBF forklifts, robots, \u0B8A\u0BB4\u0BBF\u0BAF\u0BB0\u0BCD\u0B95\u0BB3\u0BCD, carts, picking, packing, route line \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD drive mode. \u0B8E\u0BB3\u0BBF\u0BAF JavaScript, \u0B9A\u0BBE\u0BB0\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD \u0B87\u0BB2\u0BCD\u0BB2\u0BC8.",popular:"\u0BAA\u0BBF\u0BB0\u0BAA\u0BB2\u0BAE\u0BBE\u0BA9 \u0BAA\u0B95\u0BCD\u0B95\u0B99\u0BCD\u0B95\u0BB3\u0BCD",copy:"\u0BA8\u0B95\u0BB2\u0BCD",notTranslated:"\u0B87\u0BA8\u0BCD\u0BA4\u0BAA\u0BCD \u0BAA\u0B95\u0BCD\u0B95\u0BAE\u0BCD \u0B87\u0BA9\u0BCD\u0BA9\u0BC1\u0BAE\u0BCD {lang} \u0BAE\u0BCA\u0BB4\u0BBF\u0BAF\u0BBF\u0BB2\u0BCD \u0BAE\u0BCA\u0BB4\u0BBF\u0BAA\u0BC6\u0BAF\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BB5\u0BBF\u0BB2\u0BCD\u0BB2\u0BC8. \u0B86\u0B99\u0BCD\u0B95\u0BBF\u0BB2\u0BA4\u0BCD\u0BA4\u0BBF\u0BB2\u0BCD \u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BAA\u0BCD\u0BAA\u0B9F\u0BC1\u0B95\u0BBF\u0BB1\u0BA4\u0BC1.",menu:"Menu",footer:"Warehouse Map Provider \u0B86\u0BB5\u0BA3\u0BAE\u0BCD",fullLang:"\u0BAE\u0BC1\u0BB4\u0BC1\u0BAE\u0BC8\u0BAF\u0BBE\u0BA9\u0BA4\u0BC1",partLang:"\u0BAA\u0B95\u0BC1\u0BA4\u0BBF \u0BAE\u0BCA\u0BB4\u0BBF\u0BAA\u0BC6\u0BAF\u0BB0\u0BCD\u0BAA\u0BCD\u0BAA\u0BC1",pages:"\u0BAA\u0B95\u0BCD\u0B95\u0B99\u0BCD\u0B95\u0BB3\u0BCD",skip:"\u0B89\u0BB3\u0BCD\u0BB3\u0B9F\u0B95\u0BCD\u0B95\u0BA4\u0BCD\u0BA4\u0BBF\u0BB1\u0BCD\u0B95\u0BC1\u0B9A\u0BCD \u0B9A\u0BC6\u0BB2\u0BCD",jump:"\u0BA4\u0BBF\u0BB1"},hi:{docs:"\u0926\u0938\u094D\u0924\u093E\u0935\u0947\u091C\u093C",search:"\u0926\u0938\u094D\u0924\u093E\u0935\u0947\u091C\u093C \u092E\u0947\u0902 \u0916\u094B\u091C\u0947\u0902",noResults:"\u0915\u0941\u091B \u0928\u0939\u0940\u0902 \u092E\u093F\u0932\u093E:",home:"\u092E\u0941\u0916\u094D\u092F \u092A\u0943\u0937\u094D\u0920",onThisPage:"\u0907\u0938 \u092A\u0943\u0937\u094D\u0920 \u092A\u0930",prev:"\u092A\u093F\u091B\u0932\u093E",next:"\u0905\u0917\u0932\u093E",theme:"Theme",light:"Light",dark:"Dark",auto:"Auto",language:"\u092D\u093E\u0937\u093E",designer:"Designer",tryDesigner:"Designer \u0916\u094B\u0932\u0947\u0902",getStarted:"\u0936\u0941\u0930\u0942 \u0915\u0930\u0947\u0902",liveDemo:"\u0932\u093E\u0907\u0935 \u0928\u0915\u094D\u0936\u093E",heroTitle:"Warehouse Map",heroText:"\u0906\u092A\u0915\u0947 \u092A\u0947\u091C \u092E\u0947\u0902 \u091C\u094B\u0921\u093C\u093E \u091C\u093E \u0938\u0915\u0928\u0947 \u0935\u093E\u0932\u093E \u0917\u094B\u0926\u093E\u092E \u0915\u093E \u0928\u0915\u094D\u0936\u093E: racks, bays, bins, \u0905\u0938\u0932\u0940 \u0938\u0921\u093C\u0915\u094B\u0902 \u092A\u0930 \u0932\u093E\u0907\u0935 forklifts, robots, \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u0914\u0930 carts, picking, packing, route line \u0914\u0930 drive mode \u0915\u0947 \u0938\u093E\u0925\u0964 \u0938\u093E\u0926\u093E JavaScript, \u0915\u094B\u0908 dependency \u0928\u0939\u0940\u0902\u0964",popular:"\u0932\u094B\u0915\u092A\u094D\u0930\u093F\u092F \u092A\u0943\u0937\u094D\u0920",copy:"\u0915\u0949\u092A\u0940",notTranslated:"\u092F\u0939 \u092A\u0943\u0937\u094D\u0920 \u0905\u092D\u0940 {lang} \u092E\u0947\u0902 \u0905\u0928\u0942\u0926\u093F\u0924 \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u092F\u0939 \u0905\u0902\u0917\u094D\u0930\u0947\u091C\u093C\u0940 \u092E\u0947\u0902 \u0926\u093F\u0916\u093E\u092F\u093E \u0917\u092F\u093E \u0939\u0948\u0964",menu:"Menu",footer:"Warehouse Map Provider \u0926\u0938\u094D\u0924\u093E\u0935\u0947\u091C\u093C",fullLang:"\u092A\u0942\u0930\u094D\u0923",partLang:"\u0906\u0902\u0936\u093F\u0915 \u0905\u0928\u0941\u0935\u093E\u0926",pages:"\u092A\u0943\u0937\u094D\u0920",skip:"\u0938\u093E\u092E\u0917\u094D\u0930\u0940 \u092A\u0930 \u091C\u093E\u090F\u0901",jump:"\u0916\u094B\u0932\u0947\u0902"}};var Fe={en:{start:["Get started","What it is, how to run it, how it works"],integrate:["Use it in your project","React, C#, Laravel, PHP, Python, Flutter, plain JavaScript ..."],data:["Data and live","What to send, how live works, real outputs, API"],features:["Features and design","Options, show / hide, routes, drive mode, colours, roads, orders"],tools:["Tools","Warehouse designer and the data generator"],operate:["Run and maintain","Security, saved data, tests, limits"]},si:{start:["\u0D86\u0DBB\u0DB8\u0DCA\u0DB7\u0DBA","\u0D91\u0DBA \u0DB8\u0DDC\u0D9A\u0D9A\u0DCA\u0DAF, \u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0D9A\u0DBB\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA, \u0D9A\u0DCA\u200D\u0DBB\u0DD2\u0DBA\u0DCF \u0D9A\u0DBB\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA"],integrate:["\u0D94\u0DB6\u0DDA project \u0D91\u0D9A\u0DDA \u0DB7\u0DCF\u0DC0\u0DD2\u0DAD\u0DBA","React, C#, Laravel, PHP, Python, Flutter, \u0DC3\u0DBB\u0DBD JavaScript ..."],data:["\u0DAF\u0DAD\u0DCA\u0DAD \u0DC3\u0DC4 \u0DC3\u0DA2\u0DD3\u0DC0\u0DD3","\u0DBA\u0DD0\u0DC0\u0DD2\u0DBA \u0DBA\u0DD4\u0DAD\u0DD4 \u0DAF\u0DDA, live \u0D9A\u0DCA\u200D\u0DBB\u0DD2\u0DBA\u0DCF \u0D9A\u0DBB\u0DB1 \u0D86\u0D9A\u0DCF\u0DBB\u0DBA, \u0DC3\u0DD0\u0DB6\u0DD1 outputs, API"],features:["\u0DC0\u0DD2\u0DC1\u0DDA\u0DC2\u0DCF\u0D82\u0D9C \u0DC3\u0DC4 \u0DB1\u0DD2\u0DBB\u0DCA\u0DB8\u0DCF\u0DAB\u0DBA","Options, show / hide, routes, drive mode, \u0DC0\u0DBB\u0DCA\u0DAB, \u0DB4\u0DCF\u0DBB\u0DC0\u0DBD\u0DCA, \u0D87\u0DAB\u0DC0\u0DD4\u0DB8\u0DCA"],tools:["\u0DB8\u0DD9\u0DC0\u0DBD\u0DB8\u0DCA","Warehouse designer \u0DC3\u0DC4 data generator \u0D91\u0D9A"],operate:["\u0DB0\u0DCF\u0DC0\u0DB1\u0DBA \u0DC3\u0DC4 \u0DB1\u0DA9\u0DAD\u0DCA\u0DAD\u0DD4\u0DC0","\u0D86\u0DBB\u0D9A\u0DCA\u0DC2\u0DCF\u0DC0, \u0DC3\u0DD4\u0DBB\u0DD0\u0D9A\u0DD2 \u0DAF\u0DAD\u0DCA\u0DAD, tests, \u0DC3\u0DD3\u0DB8\u0DCF"]},ta:{start:["\u0BA4\u0BCA\u0B9F\u0B99\u0BCD\u0B95\u0BC1\u0B99\u0BCD\u0B95\u0BB3\u0BCD","\u0B87\u0BA4\u0BC1 \u0B8E\u0BA9\u0BCD\u0BA9, \u0B8E\u0BAA\u0BCD\u0BAA\u0B9F\u0BBF \u0B87\u0BAF\u0B95\u0BCD\u0B95\u0BC1\u0BB5\u0BA4\u0BC1, \u0B8E\u0BAA\u0BCD\u0BAA\u0B9F\u0BBF \u0BB5\u0BC7\u0BB2\u0BC8 \u0B9A\u0BC6\u0BAF\u0BCD\u0B95\u0BBF\u0BB1\u0BA4\u0BC1"],integrate:["\u0B89\u0B99\u0BCD\u0B95\u0BB3\u0BCD project-\u0B87\u0BB2\u0BCD \u0BAA\u0BAF\u0BA9\u0BCD\u0BAA\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B99\u0BCD\u0B95\u0BB3\u0BCD","React, C#, Laravel, PHP, Python, Flutter, \u0B8E\u0BB3\u0BBF\u0BAF JavaScript ..."],data:["\u0BA4\u0BB0\u0BB5\u0BC1 \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0BA8\u0BC7\u0BB0\u0B9F\u0BBF","\u0B8E\u0BA9\u0BCD\u0BA9 \u0B85\u0BA9\u0BC1\u0BAA\u0BCD\u0BAA \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD, \u0BA8\u0BC7\u0BB0\u0B9F\u0BBF\u0BA4\u0BCD \u0BA4\u0BB0\u0BB5\u0BC1 \u0B8E\u0BAA\u0BCD\u0BAA\u0B9F\u0BBF, \u0B89\u0BA3\u0BCD\u0BAE\u0BC8\u0BAF\u0BBE\u0BA9 outputs, API"],features:["\u0B85\u0BAE\u0BCD\u0B9A\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0BB5\u0B9F\u0BBF\u0BB5\u0BAE\u0BC8\u0BAA\u0BCD\u0BAA\u0BC1","Options, show / hide, routes, drive mode, \u0BA8\u0BBF\u0BB1\u0B99\u0BCD\u0B95\u0BB3\u0BCD, \u0B9A\u0BBE\u0BB2\u0BC8\u0B95\u0BB3\u0BCD, \u0B86\u0BB0\u0BCD\u0B9F\u0BB0\u0BCD\u0B95\u0BB3\u0BCD"],tools:["\u0B95\u0BB0\u0BC1\u0BB5\u0BBF\u0B95\u0BB3\u0BCD","Warehouse designer \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD data generator"],operate:["\u0B87\u0BAF\u0B95\u0BCD\u0B95\u0BAE\u0BCD \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0BAA\u0BB0\u0BBE\u0BAE\u0BB0\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1","\u0BAA\u0BBE\u0BA4\u0BC1\u0B95\u0BBE\u0BAA\u0BCD\u0BAA\u0BC1, \u0B9A\u0BC7\u0BAE\u0BBF\u0BA4\u0BCD\u0BA4 \u0BA4\u0BB0\u0BB5\u0BC1, \u0B9A\u0BCB\u0BA4\u0BA9\u0BC8\u0B95\u0BB3\u0BCD, \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD"]},hi:{start:["\u0936\u0941\u0930\u0942 \u0915\u0930\u0947\u0902","\u092F\u0939 \u0915\u094D\u092F\u093E \u0939\u0948, \u0915\u0948\u0938\u0947 \u091A\u0932\u093E\u090F\u0901, \u0915\u0948\u0938\u0947 \u0915\u093E\u092E \u0915\u0930\u0924\u093E \u0939\u0948"],integrate:["\u0905\u092A\u0928\u0947 project \u092E\u0947\u0902 \u0909\u092A\u092F\u094B\u0917 \u0915\u0930\u0947\u0902","React, C#, Laravel, PHP, Python, Flutter, \u0938\u093E\u0926\u093E JavaScript ..."],data:["\u0921\u0947\u091F\u093E \u0914\u0930 \u0932\u093E\u0907\u0935","\u0915\u094D\u092F\u093E \u092D\u0947\u091C\u0928\u093E \u0939\u0948, \u0932\u093E\u0907\u0935 \u0915\u0948\u0938\u0947 \u0915\u093E\u092E \u0915\u0930\u0924\u093E \u0939\u0948, \u0905\u0938\u0932\u0940 outputs, API"],features:["\u0938\u0941\u0935\u093F\u0927\u093E\u090F\u0901 \u0914\u0930 \u0921\u093F\u091C\u093C\u093E\u0907\u0928","Options, show / hide, routes, drive mode, \u0930\u0902\u0917, \u0938\u0921\u093C\u0915\u0947\u0902, \u0911\u0930\u094D\u0921\u0930"],tools:["\u0909\u092A\u0915\u0930\u0923","Warehouse designer \u0914\u0930 data generator"],operate:["\u091A\u0932\u093E\u090F\u0901 \u0914\u0930 \u0938\u0902\u092D\u093E\u0932\u0947\u0902","\u0938\u0941\u0930\u0915\u094D\u0937\u093E, \u0938\u0939\u0947\u091C\u093E \u0917\u092F\u093E \u0921\u0947\u091F\u093E, tests, \u0938\u0940\u092E\u093E\u090F\u0901"]}},sd={ta:{overview:"\u0B87\u0BA8\u0BCD\u0BA4 package \u0B8E\u0BA9\u0BCD\u0BA9",quickstart:"\u0BB5\u0BBF\u0BB0\u0BC8\u0BB5\u0BC1 \u0BA4\u0BCA\u0B9F\u0B95\u0BCD\u0B95\u0BAE\u0BCD",platforms:"Windows, Linux \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD macOS",arch:"\u0B87\u0BA4\u0BC1 \u0B8E\u0BAA\u0BCD\u0BAA\u0B9F\u0BBF \u0BB5\u0BC7\u0BB2\u0BC8 \u0B9A\u0BC6\u0BAF\u0BCD\u0B95\u0BBF\u0BB1\u0BA4\u0BC1",structure:"Package \u0B89\u0BB3\u0BCD\u0BB3\u0B9F\u0B95\u0BCD\u0B95\u0BAE\u0BCD",other:"\u0BAE\u0BB1\u0BCD\u0BB1\u0BCA\u0BB0\u0BC1 project-\u0B87\u0BB2\u0BCD \u0BAA\u0BAF\u0BA9\u0BCD\u0BAA\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0BA4\u0BB2\u0BCD",stacks:"\u0B89\u0B99\u0BCD\u0B95\u0BB3\u0BCD stack-\u0B87\u0BB2\u0BCD \u0BAA\u0BAF\u0BA9\u0BCD\u0BAA\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0BA4\u0BB2\u0BCD",npm:"npm package \u0B86\u0B95 install \u0B9A\u0BC6\u0BAF\u0BCD\u0BA4\u0BB2\u0BCD",plainjs:"\u0B8E\u0BB3\u0BBF\u0BAF HTML \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD JavaScript",nodejs:"Packages \u0B87\u0BB2\u0BCD\u0BB2\u0BBE\u0BA4 Node.js",php:"Framework \u0B87\u0BB2\u0BCD\u0BB2\u0BBE\u0BA4 PHP",examples:"\u0B87\u0BAF\u0B95\u0BCD\u0B95\u0B95\u0BCD\u0B95\u0BC2\u0B9F\u0BBF\u0BAF \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BC1\u0B95\u0BB3\u0BCD",datalayout:"\u0B85\u0BA9\u0BC1\u0BAA\u0BCD\u0BAA \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BBF\u0BAF \u0BA4\u0BB0\u0BB5\u0BC1 (1): layout",live:"\u0B85\u0BA9\u0BC1\u0BAA\u0BCD\u0BAA \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BBF\u0BAF \u0BA4\u0BB0\u0BB5\u0BC1 (2): \u0BA8\u0BC7\u0BB0\u0B9F\u0BBF\u0BA4\u0BCD \u0BA4\u0BB0\u0BB5\u0BC1",outputs:"\u0B89\u0BA3\u0BCD\u0BAE\u0BC8\u0BAF\u0BBE\u0BA9 outputs",data:"Data \u0B95\u0BCB\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD",api:"API \u0B95\u0BC1\u0BB1\u0BBF\u0BAA\u0BCD\u0BAA\u0BC1",embed:"Library: options, methods, events",show:"Show / hide variables",features:"\u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BAA\u0BCD\u0BAA\u0B9F\u0BC1\u0BAA\u0BB5\u0BC8 (enabled features)",navigation:"Route line, \u0B85\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4 pick, batches, drive mode",warehouses:"\u0B95\u0BBF\u0B9F\u0B99\u0BCD\u0B95\u0BC1\u0B95\u0BB3\u0BCD, racks, \u0B87\u0B9F\u0B99\u0BCD\u0B95\u0BB3\u0BCD",gates:"Gates (IN / OUT)",roads:"\u0B9A\u0BBE\u0BB2\u0BC8\u0B95\u0BB3\u0BCD \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0BAA\u0BCB\u0B95\u0BCD\u0B95\u0BC1\u0BB5\u0BB0\u0BA4\u0BCD\u0BA4\u0BC1 \u0BAA\u0B95\u0BCD\u0B95\u0BAE\u0BCD",fleet:"\u0BAE\u0BA9\u0BBF\u0BA4\u0BB0\u0BCD\u0B95\u0BB3\u0BCD, \u0BB5\u0BBE\u0B95\u0BA9\u0B99\u0BCD\u0B95\u0BB3\u0BCD, carts",flow:"Rest room, picking, packing",parking:"Parking \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD cart stands",stock:"\u0B87\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1 \u0BA8\u0BBF\u0BB1\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD tooltips",ui:"\u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0B95\u0BCD \u0B95\u0B9F\u0BCD\u0B9F\u0BC1\u0BAA\u0BCD\u0BAA\u0BBE\u0B9F\u0BC1\u0B95\u0BB3\u0BCD \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD themes",colours:"\u0BA8\u0BBF\u0BB1 \u0BB5\u0BBF\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD panels",designer:"Warehouse designer",make:"\u0B89\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0B9A\u0BCA\u0BA8\u0BCD\u0BA4 \u0B95\u0BBF\u0B9F\u0B99\u0BCD\u0B95\u0BC8 \u0B89\u0BB0\u0BC1\u0BB5\u0BBE\u0B95\u0BCD\u0B95\u0BC1\u0BA4\u0BB2\u0BCD",server:"Server \u0B85\u0BAE\u0BC8\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD",tests:"\u0B9A\u0BCB\u0BA4\u0BA9\u0BC8\u0B95\u0BB3\u0BCD",faq:"\u0B9A\u0BBF\u0B95\u0BCD\u0B95\u0BB2\u0BCD \u0BA4\u0BC0\u0BB0\u0BCD\u0BB5\u0BC1 \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0BB5\u0BB0\u0BAE\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD",credits:"Icons \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0B89\u0BB0\u0BBF\u0BAE\u0BAE\u0BCD"},hi:{overview:"\u092F\u0939 package \u0915\u094D\u092F\u093E \u0939\u0948",quickstart:"\u0924\u094D\u0935\u0930\u093F\u0924 \u0936\u0941\u0930\u0941\u0906\u0924",platforms:"Windows, Linux \u0914\u0930 macOS",arch:"\u092F\u0939 \u0915\u0948\u0938\u0947 \u0915\u093E\u092E \u0915\u0930\u0924\u093E \u0939\u0948",structure:"Package \u0915\u0940 \u0938\u093E\u092E\u0917\u094D\u0930\u0940",other:"\u0926\u0942\u0938\u0930\u0947 project \u092E\u0947\u0902 \u0909\u092A\u092F\u094B\u0917",stacks:"\u0905\u092A\u0928\u0947 stack \u092E\u0947\u0902 \u0909\u092A\u092F\u094B\u0917",npm:"npm package \u0915\u0947 \u0930\u0942\u092A \u092E\u0947\u0902 install",plainjs:"\u0938\u093E\u0926\u093E HTML \u0914\u0930 JavaScript",nodejs:"\u092C\u093F\u0928\u093E packages \u0915\u0947 Node.js",php:"\u092C\u093F\u0928\u093E framework \u0915\u0947 PHP",examples:"\u091A\u0932\u093E\u0928\u0947 \u092F\u094B\u0917\u094D\u092F \u0909\u0926\u093E\u0939\u0930\u0923",datalayout:"\u0915\u094D\u092F\u093E \u0921\u0947\u091F\u093E \u092D\u0947\u091C\u0947\u0902 (1): layout",live:"\u0915\u094D\u092F\u093E \u0921\u0947\u091F\u093E \u092D\u0947\u091C\u0947\u0902 (2): \u0932\u093E\u0907\u0935 \u0921\u0947\u091F\u093E",outputs:"\u0905\u0938\u0932\u0940 outputs",data:"Data \u092B\u093C\u093E\u0907\u0932\u0947\u0902",api:"API \u0938\u0902\u0926\u0930\u094D\u092D",embed:"Library: options, methods, events",show:"Show / hide variables",features:"\u0915\u094D\u092F\u093E \u0926\u093F\u0916\u0924\u093E \u0939\u0948 (enabled features)",navigation:"Route line, \u0905\u0917\u0932\u093E pick, batches, drive mode",warehouses:"\u0917\u094B\u0926\u093E\u092E, racks, \u0938\u094D\u0925\u093E\u0928",gates:"Gates (IN / OUT)",roads:"\u0938\u0921\u093C\u0915\u0947\u0902 \u0914\u0930 \u092F\u093E\u0924\u093E\u092F\u093E\u0924 \u0915\u0940 \u0926\u093F\u0936\u093E",fleet:"\u0932\u094B\u0917, \u0935\u093E\u0939\u0928, carts",flow:"Rest room, picking, packing",parking:"Parking \u0914\u0930 cart stands",stock:"\u0938\u094D\u091F\u0949\u0915 \u0915\u0947 \u0930\u0902\u0917 \u0914\u0930 tooltips",ui:"\u0928\u0915\u094D\u0936\u0947 \u0915\u0947 \u0928\u093F\u092F\u0902\u0924\u094D\u0930\u0923 \u0914\u0930 themes",colours:"\u0930\u0902\u0917 \u0935\u093F\u0915\u0932\u094D\u092A \u0914\u0930 panels",designer:"Warehouse designer",make:"\u0905\u092A\u0928\u093E \u0917\u094B\u0926\u093E\u092E \u092C\u0928\u093E\u090F\u0901",server:"Server \u0938\u0947\u091F\u093F\u0902\u0917",tests:"\u092A\u0930\u0940\u0915\u094D\u0937\u0923",faq:"\u0938\u092E\u0938\u094D\u092F\u093E \u0938\u092E\u093E\u0927\u093E\u0928 \u0914\u0930 \u0938\u0940\u092E\u093E\u090F\u0901",credits:"Icons \u0914\u0930 \u0932\u093E\u0907\u0938\u0947\u0902\u0938"}};var rd={ta:{overview:`<p class="lead">\u0B89\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0BAA\u0B95\u0BCD\u0B95\u0BA4\u0BCD\u0BA4\u0BBF\u0BB2\u0BCD \u0B9A\u0BC7\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0B95\u0BCD\u0B95\u0BC2\u0B9F\u0BBF\u0BAF \u0B95\u0BBF\u0B9F\u0B99\u0BCD\u0B95\u0BC1 \u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD (\u0B8E\u0BB3\u0BBF\u0BAF JavaScript, \u0B9A\u0BBE\u0BB0\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD \u0B87\u0BB2\u0BCD\u0BB2\u0BC8) \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0BA8\u0BC7\u0BB0\u0B9F\u0BBF\u0BA4\u0BCD \u0BA4\u0BB0\u0BB5\u0BC8 \u0B89\u0BB0\u0BC1\u0BB5\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0BAE\u0BCD \u0B9A\u0BBF\u0BB1\u0BBF\u0BAF Node.js server. \u0B87\u0BA4\u0BC1 JSON-\u0B87\u0BB2\u0BBF\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4\u0BC1 racks, bays, shelves, bins \u0B86\u0B95\u0BBF\u0BAF\u0BB5\u0BB1\u0BCD\u0BB1\u0BC8 \u0BB5\u0BB0\u0BC8\u0B95\u0BBF\u0BB1\u0BA4\u0BC1; \u0B8A\u0BB4\u0BBF\u0BAF\u0BB0\u0BCD\u0B95\u0BB3\u0BCD, forklifts, robots, hand carts \u0B86\u0B95\u0BBF\u0BAF\u0BB5\u0BC8 \u0B89\u0BA3\u0BCD\u0BAE\u0BC8\u0BAF\u0BBE\u0BA9 \u0B9A\u0BBE\u0BB2\u0BC8\u0B95\u0BB3\u0BBF\u0BB2\u0BCD \u0BA8\u0B95\u0BB0\u0BCD\u0BB5\u0BA4\u0BC8\u0B95\u0BCD \u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BC1\u0B95\u0BBF\u0BB1\u0BA4\u0BC1; picking \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD packing-\u0B90 \u0B87\u0BAF\u0B95\u0BCD\u0B95\u0BC1\u0B95\u0BBF\u0BB1\u0BA4\u0BC1; \u0B92\u0BB5\u0BCD\u0BB5\u0BCA\u0BB0\u0BC1 bay-\u0BAF\u0BC8\u0BAF\u0BC1\u0BAE\u0BCD \u0B87\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1 \u0B85\u0BB3\u0BB5\u0BC1\u0B95\u0BCD\u0B95\u0BC1 \u0B8F\u0BB1\u0BCD\u0BAA \u0BB5\u0BA3\u0BCD\u0BA3\u0BAE\u0BBF\u0B9F\u0BC1\u0B95\u0BBF\u0BB1\u0BA4\u0BC1.</p>
<div class="grid">
<div class="card"><b>JSON-\u0B87\u0BB2\u0BBF\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4\u0BC1 \u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD</b>3 \u0BAE\u0BBE\u0BA4\u0BBF\u0BB0\u0BBF\u0B95\u0BCD \u0B95\u0BBF\u0B9F\u0B99\u0BCD\u0B95\u0BC1\u0B95\u0BB3\u0BCD: \u0BB5\u0BC6\u0BB5\u0BCD\u0BB5\u0BC7\u0BB1\u0BC1 \u0B85\u0BB3\u0BB5\u0BC1\u0B95\u0BB3\u0BCD, \u0BB5\u0B9F\u0BBF\u0BB5\u0B99\u0BCD\u0B95\u0BB3\u0BCD (\u0B9A\u0BC6\u0BB5\u0BCD\u0BB5\u0B95\u0BAE\u0BCD, L-\u0BB5\u0B9F\u0BBF\u0BB5\u0BAE\u0BCD) \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD rack \u0BB5\u0B9F\u0BBF\u0BB5\u0BAE\u0BC8\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD.</div>
<div class="card"><b>\u0BA8\u0BC7\u0BB0\u0B9F\u0BBF\u0BA4\u0BCD \u0BA4\u0BB0\u0BB5\u0BC1</b>Server-Sent Events stream, REST API, \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 \u0BA8\u0BC0\u0B99\u0BCD\u0B95\u0BB3\u0BC7 POST \u0B9A\u0BC6\u0BAF\u0BCD\u0BAF\u0BC1\u0BAE\u0BCD \u0BA4\u0BB0\u0BB5\u0BC1.</div>
<div class="card"><b>\u0B89\u0BA3\u0BCD\u0BAE\u0BC8\u0BAF\u0BBE\u0BA9 \u0BAA\u0BCB\u0B95\u0BCD\u0B95\u0BC1\u0BB5\u0BB0\u0BA4\u0BCD\u0BA4\u0BC1 \u0BB5\u0BBF\u0BA4\u0BBF\u0B95\u0BB3\u0BCD</b>Go \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD come \u0B9A\u0BBE\u0BB2\u0BC8\u0B95\u0BB3\u0BCD, \u0BA8\u0BBE\u0B9F\u0BCD\u0B9F\u0BC1\u0B95\u0BCD\u0B95\u0BC1 \u0B8F\u0BB1\u0BCD\u0BAA \u0B87\u0B9F\u0BA4\u0BC1 / \u0BB5\u0BB2\u0BA4\u0BC1, junction \u0BB5\u0BB0\u0BBF\u0B9A\u0BC8, parking.</div>
<div class="card"><b>Route line \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD drive mode</b>\u0B92\u0BB0\u0BC1 forklift, robot \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 \u0B8A\u0BB4\u0BBF\u0BAF\u0BB0\u0BC8\u0B95\u0BCD click \u0B9A\u0BC6\u0BAF\u0BCD\u0BA4\u0BBE\u0BB2\u0BCD \u0B85\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4 pick-\u0B95\u0BCD\u0B95\u0BBE\u0BA9 \u0BAA\u0BBE\u0BA4\u0BC8 \u0BA4\u0BC6\u0BB0\u0BBF\u0BAF\u0BC1\u0BAE\u0BCD; Drive \u0B85\u0BB4\u0BC1\u0BA4\u0BCD\u0BA4\u0BBF\u0BA9\u0BBE\u0BB2\u0BCD Google Maps \u0BAA\u0BCB\u0BB2 \u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD \u0BA4\u0BBF\u0BB0\u0BC1\u0BAE\u0BCD\u0BAA\u0BC1\u0BAE\u0BCD.</div>
</div>
<div class="warn"><b>\u0BAE\u0BBE\u0BA4\u0BBF\u0BB0\u0BBF\u0BA4\u0BCD \u0BA4\u0BB0\u0BB5\u0BC1 \u0B89\u0BB0\u0BC1\u0BB5\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BAA\u0BCD\u0BAA\u0B9F\u0BCD\u0B9F\u0BA4\u0BC1.</b> \u0B89\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0B9A\u0BCA\u0BA8\u0BCD\u0BA4\u0BA4\u0BCD \u0BA4\u0BB0\u0BB5\u0BC8 \u0B85\u0BA9\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1\u0BAE\u0BCD \u0BB5\u0BB0\u0BC8 \u0B8A\u0BB4\u0BBF\u0BAF\u0BB0\u0BCD\u0B95\u0BB3\u0BCD, forklifts, robots, \u0B87\u0BB0\u0BC1\u0BAA\u0BCD\u0BAA\u0BC1 \u0B85\u0BB3\u0BB5\u0BC1\u0B95\u0BB3\u0BCD \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD gate \u0B8E\u0BA3\u0BCD\u0BA3\u0BBF\u0B95\u0BCD\u0B95\u0BC8\u0B95\u0BB3\u0BC8 server \u0B89\u0BB0\u0BC1\u0BB5\u0BBE\u0B95\u0BCD\u0B95\u0BC1\u0B95\u0BBF\u0BB1\u0BA4\u0BC1. <code>MODE=external</code> \u0BAE\u0BC2\u0BB2\u0BAE\u0BCD \u0B89\u0B99\u0BCD\u0B95\u0BB3\u0BCD \u0BA4\u0BB0\u0BB5\u0BC8 \u0BAE\u0B9F\u0BCD\u0B9F\u0BC1\u0BAE\u0BC7 \u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BB2\u0BBE\u0BAE\u0BCD.</div>`,quickstart:`<p><b>\u0BA4\u0BC7\u0BB5\u0BC8:</b> Node.js 18 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 \u0B85\u0BA4\u0BB1\u0BCD\u0B95\u0BC1 \u0BAE\u0BC7\u0BB2\u0BCD. \u0B8E\u0BA4\u0BC8\u0BAF\u0BC1\u0BAE\u0BCD install \u0B9A\u0BC6\u0BAF\u0BCD\u0BAF \u0BB5\u0BC7\u0BA3\u0BCD\u0B9F\u0BBF\u0BAF\u0BA4\u0BBF\u0BB2\u0BCD\u0BB2\u0BC8 (<code>npm install</code> \u0BA4\u0BC7\u0BB5\u0BC8\u0BAF\u0BBF\u0BB2\u0BCD\u0BB2\u0BC8).</p>
<pre data-lang="term"><code>> cd warehouse-package
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<table><tr><th>URL</th><th>\u0B8E\u0BA9\u0BCD\u0BA9 \u0BA4\u0BC6\u0BB0\u0BBF\u0BAF\u0BC1\u0BAE\u0BCD</th></tr>
<tr><td><code>http://127.0.0.1:5173/</code></td><td>\u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD \u0BAE\u0B9F\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD</td></tr>
<tr><td><code>http://127.0.0.1:5173/viewer/console.html</code></td><td>Admin console: \u0B8A\u0BB4\u0BBF\u0BAF\u0BB0\u0BCD / \u0BB5\u0BBE\u0B95\u0BA9 \u0B8E\u0BA3\u0BCD\u0BA3\u0BBF\u0B95\u0BCD\u0B95\u0BC8, \u0BAA\u0BC6\u0BAF\u0BB0\u0BCD \u0BAE\u0BBE\u0BB1\u0BCD\u0BB1\u0BAE\u0BCD, gates, picks, show/hide, theme</td></tr>
<tr><td><code>http://127.0.0.1:5173/designer/</code></td><td>Warehouse designer: \u0B85\u0BB3\u0BB5\u0BC1\u0B95\u0BB3\u0BC8 \u0BAE\u0BBE\u0BB1\u0BCD\u0BB1\u0BBF\u0BA9\u0BBE\u0BB2\u0BCD \u0BB5\u0B9F\u0BBF\u0BB5\u0BAE\u0BC8\u0BAA\u0BCD\u0BAA\u0BC1 \u0B89\u0B9F\u0BA9\u0BC7 \u0BAE\u0BBE\u0BB1\u0BC1\u0BAE\u0BCD</td></tr>
<tr><td><code>http://127.0.0.1:5173/docs/</code></td><td>\u0B87\u0BA8\u0BCD\u0BA4 \u0B86\u0BB5\u0BA3\u0BAE\u0BCD</td></tr></table>
<h3>\u0B95\u0B9F\u0BCD\u0B9F\u0BB3\u0BC8\u0B95\u0BB3\u0BCD</h3>
<table><tr><th>\u0B95\u0B9F\u0BCD\u0B9F\u0BB3\u0BC8</th><th>\u0BAA\u0BAF\u0BA9\u0BCD</th></tr>
<tr><td><code>npm start</code></td><td>Server-\u0B90\u0BA4\u0BCD \u0BA4\u0BCA\u0B9F\u0B99\u0BCD\u0B95\u0BC1\u0BAE\u0BCD (\u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD, API, admin console, docs).</td></tr>
<tr><td><code>npm run validate</code></td><td>\u0B8E\u0BB2\u0BCD\u0BB2\u0BBE JSON \u0BA4\u0BB0\u0BB5\u0BC8\u0BAF\u0BC1\u0BAE\u0BCD \u0B9A\u0BB0\u0BBF\u0BAA\u0BBE\u0BB0\u0BCD\u0B95\u0BCD\u0B95\u0BC1\u0BAE\u0BCD.</td></tr>
<tr><td><code>npm test</code></td><td>\u0BA4\u0BBE\u0BA9\u0BBF\u0BAF\u0B99\u0BCD\u0B95\u0BBF \u0B9A\u0BCB\u0BA4\u0BA9\u0BC8\u0B95\u0BB3\u0BC8 \u0B87\u0BAF\u0B95\u0BCD\u0B95\u0BC1\u0BAE\u0BCD (30).</td></tr>
<tr><td><code>node scripts/generate-data.js</code></td><td>Layout spec-\u0B87\u0BB2\u0BBF\u0BB0\u0BC1\u0BA8\u0BCD\u0BA4\u0BC1 \u0BAE\u0BBE\u0BA4\u0BBF\u0BB0\u0BBF\u0BA4\u0BCD \u0BA4\u0BB0\u0BB5\u0BC8 \u0BAE\u0BC0\u0BA3\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD \u0B89\u0BB0\u0BC1\u0BB5\u0BBE\u0B95\u0BCD\u0B95\u0BC1\u0BAE\u0BCD.</td></tr></table>`,navigation:`<p class="lead">\u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BA4\u0BCD\u0BA4\u0BBF\u0BB2\u0BCD \u0B92\u0BB0\u0BC1 <b>forklift, robot \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 \u0B8A\u0BB4\u0BBF\u0BAF\u0BB0\u0BC8</b> click \u0B9A\u0BC6\u0BAF\u0BCD\u0BAF\u0BC1\u0B99\u0BCD\u0B95\u0BB3\u0BCD. \u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD \u0B85\u0BB5\u0BB0\u0BA4\u0BC1 <b>route line</b>-\u0B90 (Google Maps \u0BAA\u0BCB\u0BB2 \u0BA8\u0BC0\u0BB2 \u0BA8\u0BBF\u0BB1\u0BA4\u0BCD\u0BA4\u0BBF\u0BB2\u0BCD) \u0B8E\u0B9F\u0BC1\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0BCB\u0B95\u0BC1\u0BAE\u0BCD \u0BAA\u0BCA\u0BB0\u0BC1\u0B9F\u0BCD\u0B95\u0BB3\u0BC1\u0B95\u0BCD\u0B95\u0BBE\u0BA9 \u0B8E\u0BA3\u0BCD \u0BA8\u0BBF\u0BB1\u0BC1\u0BA4\u0BCD\u0BA4\u0B99\u0BCD\u0B95\u0BB3\u0BC1\u0B9F\u0BA9\u0BCD \u0BB5\u0BB0\u0BC8\u0B95\u0BBF\u0BB1\u0BA4\u0BC1; \u0B92\u0BB0\u0BC1 \u0B85\u0B9F\u0BCD\u0B9F\u0BC8 <b>\u0B85\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4 pick</b>, \u0B85\u0BA4\u0BB1\u0BCD\u0B95\u0BC1\u0BAA\u0BCD \u0BAA\u0BBF\u0BB1\u0B95\u0BC1 \u0B8E\u0BA4\u0BCD\u0BA4\u0BA9\u0BC8, \u0BA4\u0BC2\u0BB0\u0BAE\u0BCD \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD \u0BA8\u0BC7\u0BB0\u0BA4\u0BCD\u0BA4\u0BC8\u0B95\u0BCD \u0B95\u0BBE\u0B9F\u0BCD\u0B9F\u0BC1\u0B95\u0BBF\u0BB1\u0BA4\u0BC1. <b>Drive</b> \u0B85\u0BB4\u0BC1\u0BA4\u0BCD\u0BA4\u0BBF\u0BA9\u0BBE\u0BB2\u0BCD camera \u0B85\u0BA8\u0BCD\u0BA4 marker-\u0B90\u0BAA\u0BCD \u0BAA\u0BBF\u0BA9\u0BCD\u0BA4\u0BCA\u0B9F\u0BB0\u0BC1\u0BAE\u0BCD; marker \u0B8E\u0BAA\u0BCD\u0BAA\u0BCB\u0BA4\u0BC1\u0BAE\u0BCD "\u0BAE\u0BC7\u0BB2\u0BC7" \u0B9A\u0BC6\u0BB2\u0BCD\u0BB2\u0BC1\u0BAE\u0BCD\u0BAA\u0B9F\u0BBF <b>\u0BB5\u0BB0\u0BC8\u0BAA\u0B9F\u0BAE\u0BCD \u0BA4\u0BBF\u0BB0\u0BC1\u0BAE\u0BCD\u0BAA\u0BC1\u0BAE\u0BCD</b>.</p>
<h3>\u0BAF\u0BBE\u0BB0\u0BC1\u0B95\u0BCD\u0B95\u0BC1 \u0B87\u0BAF\u0B95\u0BCD\u0B95\u0BC1\u0BB5\u0BA4\u0BC1</h3>
<p><code>routeLine</code> \u0BAE\u0BB1\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD <code>drive</code> \u0B86\u0B95\u0BBF\u0BAF \u0B87\u0BB0\u0BC1 option-\u0B95\u0BB3\u0BC1\u0BAE\u0BCD <code>true</code> (\u0B85\u0BA9\u0BC8\u0BB5\u0BB0\u0BC1\u0B95\u0BCD\u0B95\u0BC1\u0BAE\u0BCD), <code>false</code> (\u0BAF\u0BBE\u0BB0\u0BC1\u0B95\u0BCD\u0B95\u0BC1\u0BAE\u0BCD \u0B87\u0BB2\u0BCD\u0BB2\u0BC8), \u0B92\u0BB0\u0BC1 \u0BB5\u0B95\u0BC8 (<code>'employee'</code>, <code>'forklift'</code>, <code>'robot'</code>) \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 \u0BB5\u0B95\u0BC8\u0B95\u0BB3\u0BBF\u0BA9\u0BCD <b>\u0BAA\u0B9F\u0BCD\u0B9F\u0BBF\u0BAF\u0BB2\u0BCD</b> (\u0B8F\u0BA4\u0BC7\u0BA9\u0BC1\u0BAE\u0BCD \u0B87\u0BB0\u0BA3\u0BCD\u0B9F\u0BC1 \u0B85\u0BB2\u0BCD\u0BB2\u0BA4\u0BC1 \u0BAE\u0BC2\u0BA9\u0BCD\u0BB1\u0BC1\u0BAE\u0BCD) \u0B8F\u0BB1\u0BCD\u0B95\u0BC1\u0BAE\u0BCD.</p>
<pre data-lang="js" data-file="navigation.js"><code>WarehouseMap.mount(el, {
  baseUrl: 'http://127.0.0.1:5173',
  routeLine: true,                    // \u0B85\u0BA9\u0BC8\u0BB5\u0BB0\u0BC1\u0B95\u0BCD\u0B95\u0BC1\u0BAE\u0BCD route line
  drive: ['employee', 'robot']        // \u0B8A\u0BB4\u0BBF\u0BAF\u0BB0\u0BCD\u0B95\u0BB3\u0BC1\u0BAE\u0BCD robots-\u0BAE\u0BCD \u0BAE\u0B9F\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD drive \u0B9A\u0BC6\u0BAF\u0BCD\u0BAF\u0BB2\u0BBE\u0BAE\u0BCD
}).then(map => {
  map.setNavigation({ drive: 'forklift' });   // forklifts \u0BAE\u0B9F\u0BCD\u0B9F\u0BC1\u0BAE\u0BCD, \u0B87\u0BAF\u0B99\u0BCD\u0B95\u0BC1\u0BAE\u0BCD\u0BAA\u0BCB\u0BA4\u0BC1 \u0BAE\u0BBE\u0BB1\u0BCD\u0BB1\u0BB2\u0BBE\u0BAE\u0BCD
});</code></pre>
<h3>Batch picking</h3>
<p>\u0B92\u0BB0\u0BC1 picker \u0B87\u0BA9\u0BBF \u0B92\u0BB0\u0BC1 bay-\u0B95\u0BCD\u0B95\u0BC1\u0B9A\u0BCD \u0B9A\u0BC6\u0BA9\u0BCD\u0BB1\u0BC1 \u0BA4\u0BBF\u0BB0\u0BC1\u0BAE\u0BCD\u0BAA\u0BC1\u0BB5\u0BA4\u0BBF\u0BB2\u0BCD\u0BB2\u0BC8. \u0B92\u0BB0\u0BC1 \u0B86\u0BB0\u0BCD\u0B9F\u0BB0\u0BCD \u0B92\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BAA\u0BCD\u0BAA\u0B9F\u0BC1\u0BAE\u0BCD\u0BAA\u0BCB\u0BA4\u0BC1, \u0B85\u0BB0\u0BC1\u0B95\u0BBF\u0BB2\u0BCD \u0B89\u0BB3\u0BCD\u0BB3 <b>\u0B87\u0BA9\u0BCD\u0BA9\u0BC1\u0BAE\u0BCD 2 \u0B86\u0BB0\u0BCD\u0B9F\u0BB0\u0BCD\u0B95\u0BB3\u0BCD \u0BB5\u0BB0\u0BC8</b> \u0B85\u0BA4\u0BC7 picker \u0B8E\u0B9F\u0BC1\u0BA4\u0BCD\u0BA4\u0BC1\u0B95\u0BCD\u0B95\u0BCA\u0BB3\u0BCD\u0B95\u0BBF\u0BB1\u0BBE\u0BB0\u0BCD, \u0B92\u0BA9\u0BCD\u0BB1\u0BA9\u0BCD\u0BAA\u0BBF\u0BA9\u0BCD \u0B92\u0BA9\u0BCD\u0BB1\u0BBE\u0B95\u0B9A\u0BCD \u0B9A\u0BC7\u0B95\u0BB0\u0BBF\u0BA4\u0BCD\u0BA4\u0BC1, \u0BAA\u0BBF\u0BB1\u0B95\u0BC1 \u0B85\u0BA9\u0BC8\u0BA4\u0BCD\u0BA4\u0BC8\u0BAF\u0BC1\u0BAE\u0BCD \u0B9A\u0BC7\u0BB0\u0BCD\u0BA4\u0BCD\u0BA4\u0BC1 \u0B92\u0BAA\u0BCD\u0BAA\u0B9F\u0BC8\u0B95\u0BCD\u0B95\u0BBF\u0BB1\u0BBE\u0BB0\u0BCD. Route line-\u0B87\u0BB2\u0BCD 1, 2, 3 \u0BA8\u0BBF\u0BB1\u0BC1\u0BA4\u0BCD\u0BA4\u0B99\u0BCD\u0B95\u0BB3\u0BBE\u0B95\u0BA4\u0BCD \u0BA4\u0BC6\u0BB0\u0BBF\u0BAF\u0BC1\u0BAE\u0BCD. \u0B85\u0BAE\u0BC8\u0BAA\u0BCD\u0BAA\u0BC1\u0B95\u0BB3\u0BCD: <code>data/rules.json</code> \u2192 <code>picking.batch</code> (<code>maxItems</code>, <code>maxDistanceM</code>).</p>`},hi:{overview:`<p class="lead">\u0906\u092A\u0915\u0947 \u092A\u0947\u091C \u092E\u0947\u0902 \u091C\u094B\u0921\u093C\u093E \u091C\u093E \u0938\u0915\u0928\u0947 \u0935\u093E\u0932\u093E \u0917\u094B\u0926\u093E\u092E \u0915\u093E \u0928\u0915\u094D\u0936\u093E (\u0938\u093E\u0926\u093E JavaScript, \u0915\u094B\u0908 dependency \u0928\u0939\u0940\u0902) \u0914\u0930 \u0932\u093E\u0907\u0935 \u0921\u0947\u091F\u093E \u0915\u093E \u0905\u0928\u0941\u0915\u0930\u0923 \u0915\u0930\u0928\u0947 \u0935\u093E\u0932\u093E \u091B\u094B\u091F\u093E Node.js server\u0964 \u092F\u0939 JSON \u0938\u0947 racks, bays, shelves \u0914\u0930 bins \u092C\u0928\u093E\u0924\u093E \u0939\u0948; \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940, forklifts, robots \u0914\u0930 hand carts \u0915\u094B \u0905\u0938\u0932\u0940 \u0938\u0921\u093C\u0915\u094B\u0902 \u092A\u0930 \u091A\u0932\u0924\u0947 \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948; picking \u0914\u0930 packing \u091A\u0932\u093E\u0924\u093E \u0939\u0948; \u0914\u0930 \u0939\u0930 bay \u0915\u094B \u0938\u094D\u091F\u0949\u0915 \u0915\u0947 \u0938\u094D\u0924\u0930 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u0930\u0902\u0917\u0924\u093E \u0939\u0948\u0964</p>
<div class="grid">
<div class="card"><b>JSON \u0938\u0947 \u0928\u0915\u094D\u0936\u093E</b>3 \u0928\u092E\u0942\u0928\u093E \u0917\u094B\u0926\u093E\u092E: \u0905\u0932\u0917-\u0905\u0932\u0917 \u0906\u0915\u093E\u0930, \u0906\u0915\u0943\u0924\u093F\u092F\u093E\u0901 (\u0906\u092F\u0924\u093E\u0915\u093E\u0930, L-\u0906\u0915\u093E\u0930) \u0914\u0930 rack \u0921\u093F\u091C\u093C\u093E\u0907\u0928\u0964</div>
<div class="card"><b>\u0932\u093E\u0907\u0935 \u0921\u0947\u091F\u093E</b>Server-Sent Events stream, REST API, \u092F\u093E \u0906\u092A\u0915\u0947 \u0905\u092A\u0928\u0947 POST \u0915\u093F\u090F \u0921\u0947\u091F\u093E\u0964</div>
<div class="card"><b>\u0905\u0938\u0932\u0940 \u092F\u093E\u0924\u093E\u092F\u093E\u0924 \u0928\u093F\u092F\u092E</b>Go \u0914\u0930 come \u0938\u0921\u093C\u0915\u0947\u0902, \u0926\u0947\u0936 \u0915\u0947 \u0905\u0928\u0941\u0938\u093E\u0930 \u092C\u093E\u090F\u0901 / \u0926\u093E\u090F\u0901, junction \u0915\u0940 \u0915\u0924\u093E\u0930, parking\u0964</div>
<div class="card"><b>Route line \u0914\u0930 drive mode</b>\u0915\u093F\u0938\u0940 forklift, robot \u092F\u093E \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u092A\u0930 click \u0915\u0930\u0947\u0902 \u0924\u094B \u0905\u0917\u0932\u0947 pick \u0915\u093E \u0930\u093E\u0938\u094D\u0924\u093E \u0926\u093F\u0916\u0924\u093E \u0939\u0948; Drive \u0926\u092C\u093E\u0928\u0947 \u092A\u0930 Google Maps \u0915\u0940 \u0924\u0930\u0939 \u0928\u0915\u094D\u0936\u093E \u0918\u0942\u092E\u0924\u093E \u0939\u0948\u0964</div>
</div>
<div class="warn"><b>\u0928\u092E\u0942\u0928\u093E \u0921\u0947\u091F\u093E \u0905\u0928\u0941\u0915\u0930\u0923 \u0939\u0948\u0964</b> \u091C\u092C \u0924\u0915 \u0906\u092A \u0905\u092A\u0928\u093E \u0921\u0947\u091F\u093E \u0928\u0939\u0940\u0902 \u092D\u0947\u091C\u0924\u0947, \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940, forklifts, robots, \u0938\u094D\u091F\u0949\u0915 \u0915\u0940 \u092E\u093E\u0924\u094D\u0930\u093E \u0914\u0930 gate \u0915\u0940 \u0917\u093F\u0928\u0924\u0940 server \u092C\u0928\u093E\u0924\u093E \u0939\u0948\u0964 <code>MODE=external</code> \u0938\u0947 \u0915\u0947\u0935\u0932 \u0906\u092A\u0915\u093E \u0921\u0947\u091F\u093E \u0926\u093F\u0916\u093E\u092F\u093E \u091C\u093E \u0938\u0915\u0924\u093E \u0939\u0948\u0964</div>`,quickstart:`<p><b>\u0906\u0935\u0936\u094D\u092F\u0915\u0924\u093E:</b> Node.js 18 \u092F\u093E \u0928\u092F\u093E\u0964 \u0915\u0941\u091B install \u0915\u0930\u0928\u0947 \u0915\u0940 \u091C\u093C\u0930\u0942\u0930\u0924 \u0928\u0939\u0940\u0902 (<code>npm install</code> \u0928\u0939\u0940\u0902 \u091A\u093E\u0939\u093F\u090F)\u0964</p>
<pre data-lang="term"><code>> cd warehouse-package
> npm start
Warehouse map server: http://127.0.0.1:5173/   (admin console: /viewer/console.html)</code></pre>
<table><tr><th>URL</th><th>\u0915\u094D\u092F\u093E \u0926\u093F\u0916\u0924\u093E \u0939\u0948</th></tr>
<tr><td><code>http://127.0.0.1:5173/</code></td><td>\u0938\u093F\u0930\u094D\u092B\u093C \u0928\u0915\u094D\u0936\u093E</td></tr>
<tr><td><code>http://127.0.0.1:5173/viewer/console.html</code></td><td>Admin console: \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 / \u0935\u093E\u0939\u0928\u094B\u0902 \u0915\u0940 \u0917\u093F\u0928\u0924\u0940, \u0928\u093E\u092E \u092C\u0926\u0932\u0928\u093E, gates, picks, show/hide, theme</td></tr>
<tr><td><code>http://127.0.0.1:5173/designer/</code></td><td>Warehouse designer: \u0906\u0915\u093E\u0930 \u092C\u0926\u0932\u0924\u0947 \u0939\u0940 \u0921\u093F\u091C\u093C\u093E\u0907\u0928 \u0924\u0941\u0930\u0902\u0924 \u092C\u0926\u0932\u0924\u093E \u0939\u0948</td></tr>
<tr><td><code>http://127.0.0.1:5173/docs/</code></td><td>\u092F\u0939 \u0926\u0938\u094D\u0924\u093E\u0935\u0947\u091C\u093C</td></tr></table>
<h3>\u0915\u092E\u093E\u0902\u0921</h3>
<table><tr><th>\u0915\u092E\u093E\u0902\u0921</th><th>\u0915\u093E\u092E</th></tr>
<tr><td><code>npm start</code></td><td>Server \u0936\u0941\u0930\u0942 \u0915\u0930\u0924\u093E \u0939\u0948 (\u0928\u0915\u094D\u0936\u093E, API, admin console, docs)\u0964</td></tr>
<tr><td><code>npm run validate</code></td><td>\u0938\u093E\u0930\u093E JSON \u0921\u0947\u091F\u093E \u091C\u093E\u0901\u091A\u0924\u093E \u0939\u0948\u0964</td></tr>
<tr><td><code>npm test</code></td><td>\u0938\u094D\u0935\u091A\u093E\u0932\u093F\u0924 \u092A\u0930\u0940\u0915\u094D\u0937\u0923 \u091A\u0932\u093E\u0924\u093E \u0939\u0948 (30)\u0964</td></tr>
<tr><td><code>node scripts/generate-data.js</code></td><td>Layout spec \u0938\u0947 \u0928\u092E\u0942\u0928\u093E \u0921\u0947\u091F\u093E \u092B\u093F\u0930 \u0938\u0947 \u092C\u0928\u093E\u0924\u093E \u0939\u0948\u0964</td></tr></table>`,navigation:`<p class="lead">\u0928\u0915\u094D\u0936\u0947 \u092A\u0930 \u0915\u093F\u0938\u0940 <b>forklift, robot \u092F\u093E \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940</b> \u092A\u0930 click \u0915\u0930\u0947\u0902\u0964 \u0928\u0915\u094D\u0936\u093E \u0909\u0938\u0915\u0940 <b>route line</b> (Google Maps \u0915\u0940 \u0924\u0930\u0939 \u0928\u0940\u0932\u0940) \u0909\u0920\u093E\u0908 \u091C\u093E\u0928\u0947 \u0935\u093E\u0932\u0940 \u0935\u0938\u094D\u0924\u0941\u0913\u0902 \u0915\u0947 \u0915\u094D\u0930\u092E\u093E\u0902\u0915\u093F\u0924 \u092A\u0921\u093C\u093E\u0935\u094B\u0902 \u0915\u0947 \u0938\u093E\u0925 \u0916\u0940\u0902\u091A\u0924\u093E \u0939\u0948, \u0914\u0930 \u090F\u0915 \u0915\u093E\u0930\u094D\u0921 <b>\u0905\u0917\u0932\u093E pick</b>, \u0909\u0938\u0915\u0947 \u092C\u093E\u0926 \u0915\u093F\u0924\u0928\u0947 \u0939\u0948\u0902, \u0926\u0942\u0930\u0940 \u0914\u0930 \u0938\u092E\u092F \u0926\u093F\u0916\u093E\u0924\u093E \u0939\u0948\u0964 <b>Drive</b> \u0926\u092C\u093E\u090F\u0901: camera \u0909\u0938 marker \u0915\u0947 \u092A\u0940\u091B\u0947 \u091A\u0932\u0924\u093E \u0939\u0948 \u0914\u0930 <b>\u0928\u0915\u094D\u0936\u093E \u0918\u0942\u092E\u0924\u093E \u0939\u0948</b> \u0924\u093E\u0915\u093F marker \u0939\u092E\u0947\u0936\u093E "\u090A\u092A\u0930" \u0915\u0940 \u0913\u0930 \u091A\u0932\u0947\u0964</p>
<h3>\u0915\u093F\u0938\u0915\u0947 \u0932\u093F\u090F \u091A\u093E\u0932\u0942 \u0915\u0930\u0947\u0902</h3>
<p><code>routeLine</code> \u0914\u0930 <code>drive</code> \u0926\u094B\u0928\u094B\u0902 options <code>true</code> (\u0938\u092C\u0915\u0947 \u0932\u093F\u090F), <code>false</code> (\u0915\u093F\u0938\u0940 \u0915\u0947 \u0932\u093F\u090F \u0928\u0939\u0940\u0902), \u090F\u0915 \u092A\u094D\u0930\u0915\u093E\u0930 (<code>'employee'</code>, <code>'forklift'</code>, <code>'robot'</code>) \u092F\u093E \u092A\u094D\u0930\u0915\u093E\u0930\u094B\u0902 \u0915\u0940 <b>\u0938\u0942\u091A\u0940</b> (\u0915\u094B\u0908 \u0926\u094B \u092F\u093E \u0924\u0940\u0928\u094B\u0902) \u0932\u0947\u0924\u0947 \u0939\u0948\u0902\u0964</p>
<pre data-lang="js" data-file="navigation.js"><code>WarehouseMap.mount(el, {
  baseUrl: 'http://127.0.0.1:5173',
  routeLine: true,                    // \u0938\u092C\u0915\u094B route line
  drive: ['employee', 'robot']        // \u0938\u093F\u0930\u094D\u092B\u093C \u0915\u0930\u094D\u092E\u091A\u093E\u0930\u0940 \u0914\u0930 robots drive \u0915\u0930 \u0938\u0915\u0924\u0947 \u0939\u0948\u0902
}).then(map => {
  map.setNavigation({ drive: 'forklift' });   // \u0938\u093F\u0930\u094D\u092B\u093C forklifts, \u091A\u0932\u0924\u0947 \u0938\u092E\u092F \u092C\u0926\u0932\u093E \u091C\u093E \u0938\u0915\u0924\u093E \u0939\u0948
});</code></pre>
<h3>Batch picking</h3>
<p>\u0905\u092C picker \u090F\u0915 bay \u0924\u0915 \u091C\u093E\u0915\u0930 \u0932\u094C\u091F\u0924\u093E \u0928\u0939\u0940\u0902 \u0939\u0948\u0964 \u0911\u0930\u094D\u0921\u0930 \u0938\u094C\u0902\u092A\u0947 \u091C\u093E\u0928\u0947 \u092A\u0930 \u0935\u0939\u0940 picker \u092A\u093E\u0938 \u0915\u0947 <b>2 \u0914\u0930 \u0911\u0930\u094D\u0921\u0930 \u0924\u0915</b> \u0932\u0947 \u0932\u0947\u0924\u093E \u0939\u0948, \u090F\u0915-\u090F\u0915 \u0915\u0930\u0915\u0947 \u0907\u0915\u091F\u094D\u0920\u093E \u0915\u0930\u0924\u093E \u0939\u0948 \u0914\u0930 \u092B\u093F\u0930 \u0938\u092C\u0915\u094B \u0938\u093E\u0925 \u092E\u0947\u0902 \u0938\u094C\u0902\u092A\u0924\u093E \u0939\u0948\u0964 Route line \u092A\u0930 \u092F\u0947 1, 2, 3 \u092A\u0921\u093C\u093E\u0935 \u0915\u0947 \u0930\u0942\u092A \u092E\u0947\u0902 \u0926\u093F\u0916\u0924\u0947 \u0939\u0948\u0902\u0964 \u0938\u0947\u091F\u093F\u0902\u0917: <code>data/rules.json</code> \u2192 <code>picking.batch</code> (<code>maxItems</code>, <code>maxDistanceM</code>)\u0964</p>`}};var id={copy:"Copy"};function C(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Rh=/^(const|let|var|function|return|new|if|else|true|false|null|undefined|await|async|for|of|in|class|import|from|export|default|try|catch|throw|this|typeof)$/;function jo(e){for(var t=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g,n="",a=0,o;o=t.exec(e);){n+=C(e.slice(a,o.index)),a=t.lastIndex;var s=o[0],r=e.slice(a,a+3);o[1]?n+='<span class="c">'+C(s)+"</span>":o[2]?n+='<span class="'+(/^\s*:/.test(r)?"p":"s")+'">'+C(s)+"</span>":o[3]?n+='<span class="n">'+s+"</span>":Rh.test(s)?n+='<span class="k">'+s+"</span>":/^\s*\(/.test(r)?n+='<span class="f">'+s+"</span>":/^\s*:/.test(r)?n+='<span class="p">'+s+"</span>":/^[A-Z][a-z]/.test(s)?n+='<span class="t">'+s+"</span>":n+=C(s)}return n+C(e.slice(a))}function $c(e){var t=e.split(/(<script[^>]*>[\s\S]*?<\/script>)/);function n(a){return a.replace(/(<!--[\s\S]*?-->)|(<\/?)([A-Za-z][\w-]*)((?:\s+[\w:-]+(?:=(?:"[^"]*"|'[^']*'))?)*)\s*(\/?>)|([^<]+)|(<)/g,function(o,s,r,d,i,p,m,f){if(s)return'<span class="c">'+C(s)+"</span>";if(d){var g=i.replace(/\s+([\w:-]+)(=("[^"]*"|'[^']*'))?/g,function(y,k,w,R){return' <span class="at">'+k+"</span>"+(R?'=<span class="s">'+C(R)+"</span>":"")});return'<span class="tg">'+C(r)+d+"</span>"+g+'<span class="tg">'+C(p)+"</span>"}return C(m||f||o)})}return t.map(function(a){var o=a.match(/^(<script[^>]*>)([\s\S]*?)(<\/script>)$/);return o?n(o[1])+jo(o[2])+n(o[3]):n(a)}).join("")}function Oh(e){return e.split(`
`).map(function(t){var n=t.match(/^(GET|POST|PUT|DELETE)(\s+)(\S+)(.*)$/);return n?'<span class="k">'+n[1]+"</span>"+n[2]+'<span class="u">'+C(n[3])+"</span>"+jo(n[4]):jo(t)}).join(`
`)}function Nh(e){return C(e).replace(/(\/\*[\s\S]*?\*\/)/g,'<span class="c">$1</span>').replace(/(--[\w-]+)(\s*:)/g,'<span class="p">$1</span>$2').replace(/(#[0-9a-fA-F]{3,8})\b/g,'<span class="n">$1</span>').replace(/^([^\n{]+)(\{)/gm,'<span class="t">$1</span>$2')}var Ao={cs:{cm:/\/\/[^\n]*|\/\*[\s\S]*?\*\//.source,str:/\$?@?"(?:\\.|[^"\\\n])*"/.source,kw:/^(using|namespace|class|record|struct|interface|public|private|protected|internal|static|async|await|var|new|return|if|else|void|string|int|bool|double|decimal|null|true|false|foreach|for|while|in|try|catch|throw|override|virtual|readonly|get|set|this|base|out|ref|params|typeof|nameof|is|as|and|or|not|Task|object|long|float|char|byte|yield|default|switch|case|break|continue|where|select|from|let|init|required|file|global)$/},php:{cm:/\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//.source,str:/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/.source,vars:1,kw:/^(function|return|if|else|elseif|foreach|for|while|as|new|use|namespace|class|public|private|protected|static|echo|true|false|null|array|fn|try|catch|throw|extends|implements|interface|const|match|isset|empty|abstract|final|self|parent|print)$/},py:{cm:/#[^\n]*/.source,str:/"""[\s\S]*?"""|'''[\s\S]*?'''|[fbrFBR]?"(?:\\.|[^"\\\n])*"|[fbrFBR]?'(?:\\.|[^'\\\n])*'/.source,kw:/^(def|class|return|if|elif|else|for|in|while|import|from|as|with|try|except|finally|raise|None|True|False|await|async|lambda|pass|yield|not|and|or|is|global|nonlocal|break|continue|self)$/},dart:{cm:/\/\/[^\n]*|\/\*[\s\S]*?\*\//.source,str:/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/.source,kw:/^(final|var|const|class|extends|implements|with|import|void|async|await|return|if|else|for|in|while|new|null|true|false|late|required|static|Future|String|int|double|bool|override|super|this|try|catch|throw|dynamic|List|Map|Set|abstract|mixin|enum|switch|case|break|continue|get|set|factory|typedef|show|hide|as|is|part|library|export|yield)$/}};function ld(e,t){for(var n=new RegExp("("+t.cm+")|("+t.str+")|(\\b\\d+(?:\\.\\d+)?\\b)|(\\$[A-Za-z_]\\w*)|(@?[A-Za-z_]\\w*)","g"),a="",o=0,s;s=n.exec(e);){a+=C(e.slice(o,s.index)),o=n.lastIndex;var r=s[0],d=e.slice(o,o+3);s[1]?a+='<span class="c">'+C(r)+"</span>":s[2]?a+='<span class="s">'+C(r)+"</span>":s[3]?a+='<span class="n">'+r+"</span>":s[4]?a+=t.vars?'<span class="p">'+r+"</span>":C(r):r.charAt(0)==="@"?a+='<span class="f">'+C(r)+"</span>":t.kw.test(r)?a+='<span class="k">'+r+"</span>":/^\s*\(/.test(d)?a+='<span class="f">'+r+"</span>":/^[A-Z][a-z]/.test(r)?a+='<span class="t">'+r+"</span>":a+=C(r)}return a+C(e.slice(o))}function Mh(e){var t=0,n=!1;return e.split(`
`).map(function(a){var o=a.trim();if(!n&&/^@(page|inject|using|implements|inherits|model|namespace|attribute|rendermode|layout)\b/.test(o))return ld(a,Ao.cs);if(!n&&/^@(code|functions)\s*\{|^@\{/.test(o)&&(n=!0,t=0),n){for(var s=ld(a,Ao.cs),r=0;r<a.length;r++)a[r]==="{"?t++:a[r]==="}"&&t--;return t<=0&&/\}/.test(a)&&(n=!1),s}return $c(a).replace(/(@[A-Za-z_][\w.]*(?:\([^)]*\))?)/g,'<span class="cm">$1</span>')}).join(`
`)}function Ih(e){return e.split(`
`).map(function(t){var n=t.trim();if(/^[#;]/.test(n))return'<span class="c">'+C(t)+"</span>";if(/^\[.*\]$/.test(n))return'<span class="t">'+C(t)+"</span>";var a=t.match(/^(\s*)([^=\s][^=]*)=(.*)$/);return a?C(a[1])+'<span class="p">'+C(a[2])+'</span>=<span class="s">'+C(a[3])+"</span>":C(t)}).join(`
`)}function jh(e){return e.split(`
`).map(function(t){if(/^\s*#/.test(t))return'<span class="c">'+C(t)+"</span>";var n=t.match(/^(\s*)(FROM|RUN|CMD|COPY|ADD|WORKDIR|ENV|EXPOSE|ENTRYPOINT|ARG|USER|VOLUME|AS)\b(.*)$/);return n?C(n[1])+'<span class="k">'+n[2]+"</span>"+C(n[3]).replace(/(&quot;[^&]*&quot;|"[^"]*")/g,'<span class="s">$1</span>'):C(t)}).join(`
`)}function Ah(e){return e.split(`
`).map(function(t){if(/^\s*#/.test(t))return'<span class="c">'+C(t)+"</span>";var n=t.match(/^(\s*)([a-z_]+)(\s+)(.*?)(;|\{)\s*$/);return n?C(n[1])+'<span class="p">'+n[2]+"</span>"+n[3]+'<span class="s">'+C(n[4])+"</span>"+n[5]:C(t)}).join(`
`)}var Kc={term:"PS D:\\my-project&gt;",cmd:"D:\\my-project&gt;",bash:"you@linux:~/my-project$",zsh:"you@mac my-project %"},_h={term:"powershell",cmd:"cmd",bash:"bash",zsh:"zsh"};function Lh(e,t){if(e.indexOf("> ")===0||e.indexOf("$ ")===0){var n=e.slice(2),a=!0,o=n.replace(/("[^"]*"|'[^']*')|(\s#.*$)|(\s-{1,2}[\w-]+)|(\S+)/g,function(r,d,i,p,m){return d?'<span class="s">'+C(d)+"</span>":i?'<span class="c">'+C(i)+"</span>":p?'<span class="fl">'+C(p)+"</span>":a?(a=!1,'<span class="cm">'+C(m)+"</span>"):C(m)});return'<span class="pr">'+Kc[t||"term"]+"</span> "+o}if(/^\s*#/.test(e))return'<span class="c">'+C(e)+"</span>";var s=C(e);return/^(OK|PASS|ALL PASS)\b/.test(e)||/ PASS$/.test(e)?'<span class="ok">'+s+"</span>":/FAIL|CHECK THE NUMBERS|Error:/.test(e)?'<span class="er">'+s+"</span>":s.replace(/(https?:\/\/[^\s]+)/g,'<span class="u">$1</span>')}var Bh={js:"#f1e05a",html:"#e34c26",json:"#cbcb41",css:"#563d7c",http:"#89e051",cs:"#68217a",php:"#777bb4",py:"#3572a5",dart:"#00b4ab",razor:"#512bd4",ini:"#999",docker:"#2496ed",nginx:"#009639"},dd={js:"JavaScript",html:"HTML",json:"JSON",css:"CSS",http:"HTTP",cs:"C#",php:"PHP",py:"Python",dart:"Dart",razor:"Razor",ini:"INI",docker:"Dockerfile",nginx:"nginx",term:"PowerShell",cmd:"Command Prompt",bash:"Bash",zsh:"Zsh"};function zh(e){var t=e.getAttribute("data-lang")||"js",n=e.getAttribute("data-file")||"",a=e.querySelector("code").textContent.replace(/\n+$/,""),o=!!Kc[t],s;if(o)s=a.split(`
`).map(function(f){return Lh(f,t)});else{var r=t==="html"?$c(a):t==="http"?Oh(a):t==="css"?Nh(a):Ao[t]?ld(a,Ao[t]):t==="razor"?Mh(a):t==="ini"?Ih(a):t==="docker"?jh(a):t==="nginx"?Ah(a):jo(a);s=r.split(`
`)}var d=s.map(function(f){return'<span class="l">'+(f||" ")+"</span>"}).join(""),i=document.createElement("div");i.className="vsc",i.innerHTML='<div class="vsc-bar"><span class="dots"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></span><span class="t">'+(o?"TERMINAL - my-project - Visual Studio Code":C(n||dd[t])+" - my-project - Visual Studio Code")+'</span><button type="button" class="cp"></button></div>'+(o?'<div class="vsc-tabs"><span>PROBLEMS</span><span>OUTPUT</span><span>DEBUG CONSOLE</span><span class="on term">TERMINAL</span><span>PORTS</span></div>':'<div class="vsc-tabs"><span class="on"><i style="background:'+(Bh[t]||"#999")+'"></i>'+C(n||dd[t])+"</span></div>")+'<pre class="vsc-code '+(o?"tm":"ed")+'"><code>'+d+'</code></pre><div class="vsc-st'+(o?" tm":"")+'"><span>'+(o?_h[t]:"")+"</span>"+(o?"":"<span>"+dd[t]+"</span><span>UTF-8</span><span>Ln "+s.length+"</span>")+"</div>";var p=i.querySelector(".cp");function m(f){p.textContent=f?"OK":id.copy}m(!1),p.onclick=function(){var f=o&&a.split(`
`).filter(function(g){return g.indexOf("> ")===0||g.indexOf("$ ")===0}).map(function(g){return g.slice(2)}).join(`
`)||a;(navigator.clipboard?navigator.clipboard.writeText(f):Promise.reject()).then(function(){m(!0)},function(){}),setTimeout(function(){m(!1)},1200)},e.parentNode.replaceChild(i,e)}function Yc(e,t){id=Object.assign(id,t||{});var n=t&&t.lang||"en";[].forEach.call(e.querySelectorAll("[data-en]"),function(a){a.textContent=a.getAttribute("data-"+n)||a.getAttribute("data-en")}),[].forEach.call(e.querySelectorAll("pre[data-lang]"),zh),[].forEach.call(e.querySelectorAll(".tabs"),function(a){var o=[].slice.call(a.querySelectorAll(":scope>.tablist>button")),s=[].slice.call(a.querySelectorAll(":scope>.tabpanel"));function r(p){o.forEach(function(m,f){m.classList.toggle("on",f===p)}),s.forEach(function(m,f){m.classList.toggle("on",f===p)})}o.forEach(function(p,m){p.onclick=function(){r(m)}});var d=0;if(a.hasAttribute("data-os")){var i=(navigator.userAgent||"").toLowerCase();d=/mac/.test(i)?2:/linux|x11/.test(i)&&!/android/.test(i)?1:0}r(d)}),(function(){var a=e.querySelector("#pg");if(!a)return;var o=a.querySelector("iframe"),s=a.querySelector(".pg-side"),r=a.querySelector(".pg-code"),d=a.querySelector(".pg-count"),i={},p=[["Header",["header","title","warehouseSelect","floor","pills","workersPill","vehiclesPill","alertsPill","liveBadge"]],["Controls",["legend","scaleBar","layerButtons","zoomButtons","themeButton"]],["Map",["zones","aisles","gates","gateBadges","rackLabels","stations","parking","cartStands","restRooms","packStations","grid","routeLine","navCard"]],["Live",["chargers","driverNames","vehicles","workers","carts","loadLabels","alertBadges","picks"]],["Tooltip",["tooltip","tipCapacity","tipBinGrid","tipMovements","tipItems","tipGates","tipVehicles","tipNextPick"]]],m="";p.forEach(function(c){m+="<h4>"+c[0]+"</h4>",c[1].forEach(function(l){i[l]=!0,m+='<label data-k="'+l+'"><input type="checkbox" checked data-k="'+l+'"><i></i><code>'+l+"</code></label>"})}),s.querySelector(".pg-list").innerHTML=m;function f(){try{var c=o.contentWindow&&o.contentWindow.map;return c&&typeof c.setShow=="function"?c:null}catch{return null}}function g(){var c=Object.keys(i).filter(function(u){return!i[u]}),l=Object.keys(i).length;d.textContent=l-c.length+" / "+l,[].forEach.call(s.querySelectorAll("label[data-k]"),function(u){u.classList.toggle("off",!i[u.getAttribute("data-k")])}),r.textContent=c.length?"show: { "+c.map(function(u){return u+": false"}).join(", ")+" }":"// nothing hidden: every variable is true (default)"}function y(c){var l=f();if(l){var u={};u[c]=i[c],l.setShow(u)}}s.addEventListener("change",function(c){var l=c.target;l.type==="checkbox"&&(i[l.getAttribute("data-k")]=l.checked,y(l.getAttribute("data-k")),g())});function k(c){Object.keys(i).forEach(function(u){i[u]=c}),[].forEach.call(s.querySelectorAll("input[type=checkbox]"),function(u){u.checked=c});var l=f();l&&l.setShow(i),g()}a.querySelector("[data-a=all]").onclick=function(){k(!0)},a.querySelector("[data-a=none]").onclick=function(){k(!1)},a.querySelector("[data-a=theme]").onchange=function(c){var l=f();l&&l.setTheme(c.target.value)},a.querySelector("[data-a=color]").onchange=function(c){var l=f();l&&l.setColorMode(c.target.value)},a.querySelector("[data-a=entities]").onchange=function(c){var l=f();l&&l.setEntityMode(c.target.value)};var w=0,R=setInterval(function(){var c=f();c?(clearInterval(R),c.setTheme(a.querySelector("[data-a=theme]").value,!0),a.classList.add("ready")):++w>60&&(clearInterval(R),a.querySelector(".pg-warn").style.display="block")},300);g()})()}var h=la(cd()),gn=Ze.cats,pd=Object.keys(gn),Lo=pd.flatMap(e=>gn[e].map(t=>[e,t])),qh=["quickstart","navigation","live","npm","designer","server"],Bo={get(e){try{return localStorage.getItem(e)}catch{return null}},set(e,t){try{localStorage.setItem(e,t)}catch{}}},wt=(e,t)=>Ze.pages[e].title[t]||sd[t]&&sd[t][e]||Ze.pages[e].title.en;function tp(e,t){let n=Ze.pages[e];if(n.html[t])return{html:n.html[t],translated:!0};let a=rd[t]&&rd[t][e];return a?{html:a,translated:!0}:{html:n.html.en,translated:!1}}var $h=e=>e.replace(/<pre[\s\S]*?<\/pre>/g," ").replace(/<svg[\s\S]*?<\/svg>/g," ").replace(/<[^>]+>/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/\s+/g," ").trim();function Zc(){let e=location.hash.replace(/^#\/?/,"").split("?")[0].split("/").filter(Boolean);return e.length>=2&&Ze.pages[e[1]]?{cat:Ze.pages[e[1]].cat,page:e[1]}:{cat:null,page:null}}var Kh=()=>{let e=new URLSearchParams(location.search).get("lang")||Bo.get("wm-docs-lang")||(navigator.language||"en").slice(0,2);return fn.some(t=>t.code===e)?e:"en"},Z={fill:"none",stroke:"currentColor",strokeWidth:1.7,strokeLinecap:"round",strokeLinejoin:"round"},Yh={rocket:(0,h.jsxs)("g",{...Z,children:[(0,h.jsx)("path",{d:"M5 19c0-3 1-5 3-7l3 3c-2 2-4 3-6 4z"}),(0,h.jsx)("path",{d:"M9 15l5-9c2-3 5-3 7-3 0 2 0 5-3 7l-9 5"}),(0,h.jsx)("circle",{cx:"15.5",cy:"8.5",r:"1.3"})]}),plug:(0,h.jsx)("g",{...Z,children:(0,h.jsx)("path",{d:"M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0V8zM12 17v4"})}),data:(0,h.jsxs)("g",{...Z,children:[(0,h.jsx)("ellipse",{cx:"12",cy:"6",rx:"7",ry:"3"}),(0,h.jsx)("path",{d:"M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"})]}),map:(0,h.jsx)("g",{...Z,children:(0,h.jsx)("path",{d:"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6zM9 4v14M15 6v14"})}),tool:(0,h.jsx)("g",{...Z,children:(0,h.jsx)("path",{d:"M14 6a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3l9-9a4 4 0 0 0-2-2z"})}),shield:(0,h.jsxs)("g",{...Z,children:[(0,h.jsx)("path",{d:"M12 3l8 3v6c0 4.5-3.2 7.5-8 9-4.8-1.5-8-4.5-8-9V6l8-3z"}),(0,h.jsx)("path",{d:"M9 12l2 2 4-4"})]})},np=({name:e,size:t=24})=>(0,h.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24","aria-hidden":"true",children:Yh[e]}),ap={start:"rocket",integrate:"plug",data:"data",features:"map",tools:"tool",operate:"shield"};function Jh(e){return(0,I.useMemo)(()=>Lo.map(([t,n])=>{let a=wt(n,e),o=tp(n,e),s=$h(o.html);return{cat:t,id:n,title:a,text:s,low:(a+" "+s).toLowerCase(),lowTitle:a.toLowerCase()}}),[e])}function Qh(e,t){let n=t.toLowerCase().split(/\s+/).filter(Boolean);return n.length?e.map(a=>{if(!n.every(i=>a.low.includes(i)))return null;let o=0;n.forEach(i=>{a.lowTitle.includes(i)&&(o+=20),o+=Math.min(10,a.low.split(i).length-1)});let s=a.low.indexOf(n[0]),r=Math.max(0,s-40),d=(r?"\u2026":"")+a.text.slice(r,r+120)+"\u2026";return{p:a,score:o,snip:d}}).filter(Boolean).sort((a,o)=>o.score-a.score).slice(0,8):[]}function Xh({lang:e,setLang:t,theme:n,setTheme:a,t:o,onMenu:s,index:r,go:d}){let[i,p]=(0,I.useState)(""),[m,f]=(0,I.useState)(!1),[g,y]=(0,I.useState)(0),[k,w]=(0,I.useState)(!1),R=(0,I.useRef)(null),c=(0,I.useRef)(null),l=(0,I.useMemo)(()=>Qh(r,i),[r,i]);(0,I.useEffect)(()=>{y(0)},[i]),(0,I.useEffect)(()=>{let x=E=>{(E.key==="/"&&!/input|textarea|select/i.test(E.target.tagName)||E.key==="k"&&(E.ctrlKey||E.metaKey))&&(E.preventDefault(),R.current&&R.current.focus())},T=E=>{c.current&&!c.current.contains(E.target)&&(f(!1),w(!1))};return document.addEventListener("keydown",x),document.addEventListener("mousedown",T),()=>{document.removeEventListener("keydown",x),document.removeEventListener("mousedown",T)}},[]);let u=x=>{d(x.p.cat,x.p.id),p(""),f(!1),R.current.blur()},b=x=>{x.key==="ArrowDown"?(x.preventDefault(),y(T=>Math.min(l.length-1,T+1))):x.key==="ArrowUp"?(x.preventDefault(),y(T=>Math.max(0,T-1))):x.key==="Enter"&&l[g]?u(l[g]):x.key==="Escape"&&(f(!1),R.current.blur())},P={auto:"light",light:"dark",dark:"auto"}[n];return(0,h.jsxs)("header",{className:"appbar",ref:c,children:[(0,h.jsx)("button",{className:"iconbtn menu",onClick:s,"aria-label":o.menu,children:(0,h.jsx)("svg",{width:"24",height:"24",viewBox:"0 0 24 24",children:(0,h.jsx)("path",{d:"M3 6h18M3 12h18M3 18h18",...Z})})}),(0,h.jsxs)("a",{className:"brand",href:"#/","aria-label":o.home,children:[(0,h.jsxs)("svg",{width:"30",height:"30",viewBox:"0 0 32 32","aria-hidden":"true",children:[(0,h.jsx)("rect",{x:"2",y:"2",width:"28",height:"28",rx:"7",fill:"#1a73e8"}),(0,h.jsx)("path",{d:"M7 14l9-6 9 6v10H7z",fill:"#fff"}),(0,h.jsx)("path",{d:"M12 24v-7h8v7",fill:"#1a73e8"})]}),(0,h.jsxs)("span",{children:[(0,h.jsx)("b",{children:"Warehouse Map"}),(0,h.jsx)("i",{children:o.docs})]})]}),(0,h.jsxs)("div",{className:"searchbox",children:[(0,h.jsxs)("svg",{width:"20",height:"20",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,h.jsx)("circle",{cx:"11",cy:"11",r:"6.5",...Z}),(0,h.jsx)("path",{d:"M16 16l5 5",...Z})]}),(0,h.jsx)("input",{ref:R,value:i,onChange:x=>{p(x.target.value),f(!0)},onFocus:()=>f(!0),onKeyDown:b,placeholder:o.search,"aria-label":o.search}),(0,h.jsx)("kbd",{children:"/"}),m&&i&&(0,h.jsx)("div",{className:"results",role:"listbox",children:l.length?l.map((x,T)=>(0,h.jsxs)("a",{role:"option","aria-selected":T===g,className:T===g?"on":"",href:"#/"+x.p.cat+"/"+x.p.id,onMouseEnter:()=>y(T),onClick:E=>{E.preventDefault(),u(x)},children:[(0,h.jsx)("small",{children:Fe[e]?Fe[e][x.p.cat][0]:Fe.en[x.p.cat][0]}),(0,h.jsx)("b",{children:x.p.title}),(0,h.jsx)("span",{children:x.snip})]},x.p.id)):(0,h.jsxs)("div",{className:"none",children:[o.noResults," \u201C",i,"\u201D"]})})]}),(0,h.jsx)("a",{className:"pill link",href:"../designer/",children:o.designer}),(0,h.jsxs)("div",{className:"dd",children:[(0,h.jsxs)("button",{className:"pill",onClick:()=>w(!k),"aria-haspopup":"listbox","aria-expanded":k,children:[(0,h.jsxs)("svg",{width:"18",height:"18",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,h.jsx)("circle",{cx:"12",cy:"12",r:"9",...Z}),(0,h.jsx)("path",{d:"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",...Z})]}),fn.find(x=>x.code===e).name]}),k&&(0,h.jsx)("div",{className:"menu",role:"listbox",children:fn.map(x=>(0,h.jsxs)("button",{role:"option","aria-selected":x.code===e,className:x.code===e?"on":"",onClick:()=>{t(x.code),w(!1)},children:[(0,h.jsx)("span",{children:x.name}),(0,h.jsx)("small",{children:x.full?o.fullLang:o.partLang})]},x.code))})]}),(0,h.jsx)("button",{className:"iconbtn",onClick:()=>a(P),title:o.theme+": "+o[n],"aria-label":o.theme+": "+o[n],children:n==="dark"?(0,h.jsx)("svg",{width:"22",height:"22",viewBox:"0 0 24 24",children:(0,h.jsx)("path",{d:"M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z",...Z})}):n==="light"?(0,h.jsxs)("svg",{width:"22",height:"22",viewBox:"0 0 24 24",children:[(0,h.jsx)("circle",{cx:"12",cy:"12",r:"4",...Z}),(0,h.jsx)("path",{d:"M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5",...Z})]}):(0,h.jsxs)("svg",{width:"22",height:"22",viewBox:"0 0 24 24",children:[(0,h.jsx)("circle",{cx:"12",cy:"12",r:"8",...Z}),(0,h.jsx)("path",{d:"M12 4v16",...Z}),(0,h.jsx)("path",{d:"M12 4a8 8 0 0 1 0 16z",fill:"currentColor"})]})})]})}function Zh({route:e,lang:t,t:n,open:a,close:o}){let[s,r]=(0,I.useState)({});return(0,I.useEffect)(()=>{e.cat&&r(d=>({...d,[e.cat]:!0}))},[e.cat]),(0,h.jsxs)("nav",{className:"sidenav"+(a?" open":""),"aria-label":"Contents",children:[(0,h.jsx)("a",{className:"navhome"+(e.page?"":" on"),href:"#/",onClick:o,children:n.home}),pd.map(d=>{let i=s[d]!==!1&&(s[d]||d==="start");return(0,h.jsxs)("div",{className:"navcat",children:[(0,h.jsxs)("button",{className:"cathead"+(e.cat===d?" cur":""),"aria-expanded":i,onClick:()=>r({...s,[d]:!i}),children:[(0,h.jsx)(np,{name:ap[d],size:20}),(0,h.jsx)("span",{children:(Fe[t]||Fe.en)[d][0]}),(0,h.jsx)("svg",{className:"chev",width:"18",height:"18",viewBox:"0 0 24 24",children:(0,h.jsx)("path",{d:"M6 9l6 6 6-6",...Z})})]}),i&&(0,h.jsx)("ul",{children:gn[d].map(p=>(0,h.jsx)("li",{children:(0,h.jsx)("a",{className:e.page===p?"on":"","aria-current":e.page===p?"page":void 0,href:"#/"+d+"/"+p,onClick:o,children:wt(p,t)})},p))})]},d)})]})}function em({items:e,t}){let[n,a]=(0,I.useState)(null);return(0,I.useEffect)(()=>{if(!e.length)return;let o=new IntersectionObserver(s=>{s.forEach(r=>{r.isIntersecting&&a(r.target.id)})},{rootMargin:"-80px 0px -70% 0px"});return e.forEach(s=>{let r=document.getElementById(s.id);r&&o.observe(r)}),()=>o.disconnect()},[e]),e.length?(0,h.jsxs)("aside",{className:"toc","aria-label":t.onThisPage,children:[(0,h.jsx)("h6",{children:t.onThisPage}),(0,h.jsx)("ul",{children:e.map(o=>(0,h.jsx)("li",{children:(0,h.jsx)("a",{className:n===o.id?"on":"",href:"#"+o.id,onClick:s=>{s.preventDefault(),document.getElementById(o.id).scrollIntoView({behavior:"smooth",block:"start"}),a(o.id)},children:o.text})},o.id))})]}):(0,h.jsx)("aside",{className:"toc"})}function tm({route:e,lang:t,t:n}){let a=(0,I.useRef)(null),[o,s]=(0,I.useState)([]),{html:r,translated:d}=tp(e.page,t);(0,I.useEffect)(()=>{let y=a.current;Yc(y,{lang:t,copy:n.copy});let k=[].slice.call(y.querySelectorAll("h3"));k.forEach((w,R)=>{w.id="sec-"+R}),s(k.map(w=>({id:w.id,text:w.textContent}))),window.scrollTo(0,0)},[e.page,t]);let i=Lo.findIndex(y=>y[1]===e.page),p=Lo[i-1],m=Lo[i+1],f=(Fe[t]||Fe.en)[e.cat][0],g=fn.find(y=>y.code===t).name;return(0,h.jsxs)("div",{className:"pagewrap",children:[(0,h.jsxs)("article",{className:"page",children:[(0,h.jsxs)("nav",{className:"crumbs","aria-label":"Breadcrumb",children:[(0,h.jsx)("a",{href:"#/",children:n.docs}),(0,h.jsx)("span",{children:"\u203A"}),(0,h.jsx)("span",{children:f})]}),(0,h.jsx)("h1",{children:wt(e.page,t)}),!d&&(0,h.jsx)("div",{className:"banner",children:n.notTranslated.replace("{lang}",g)}),(0,h.jsx)("div",{className:"content",ref:a,dangerouslySetInnerHTML:{__html:r}},e.page+t),(0,h.jsxs)("div",{className:"pager",children:[p?(0,h.jsxs)("a",{className:"prev",href:"#/"+p[0]+"/"+p[1],children:[(0,h.jsxs)("small",{children:["\u2190 ",n.prev]}),(0,h.jsx)("b",{children:wt(p[1],t)})]}):(0,h.jsx)("span",{}),m?(0,h.jsxs)("a",{className:"next",href:"#/"+m[0]+"/"+m[1],children:[(0,h.jsxs)("small",{children:[n.next," \u2192"]}),(0,h.jsx)("b",{children:wt(m[1],t)})]}):(0,h.jsx)("span",{})]})]}),(0,h.jsx)(em,{items:o,t:n})]})}function nm({lang:e,t}){let n=Fe[e]||Fe.en;return(0,h.jsxs)("div",{className:"home",children:[(0,h.jsxs)("section",{className:"hero",children:[(0,h.jsx)("h1",{children:t.heroTitle}),(0,h.jsx)("p",{children:t.heroText}),(0,h.jsxs)("div",{className:"cta",children:[(0,h.jsx)("a",{className:"btn primary",href:"#/start/quickstart",children:t.getStarted}),(0,h.jsx)("a",{className:"btn",href:"../designer/",children:t.tryDesigner}),(0,h.jsx)("a",{className:"btn",href:"../",children:t.liveDemo})]})]}),(0,h.jsx)("div",{className:"cards",children:pd.map(a=>(0,h.jsxs)("div",{className:"catcard",children:[(0,h.jsx)("div",{className:"ic",children:(0,h.jsx)(np,{name:ap[a],size:28})}),(0,h.jsx)("h2",{children:n[a][0]}),(0,h.jsx)("p",{children:n[a][1]}),(0,h.jsx)("ul",{children:gn[a].slice(0,4).map(o=>(0,h.jsx)("li",{children:(0,h.jsx)("a",{href:"#/"+a+"/"+o,children:wt(o,e)})},o))}),(0,h.jsxs)("a",{className:"more",href:"#/"+a+"/"+gn[a][0],children:[t.jump," \xB7 ",gn[a].length," ",t.pages," \u2192"]})]},a))}),(0,h.jsx)("h2",{className:"poph",children:t.popular}),(0,h.jsx)("div",{className:"pop",children:qh.map(a=>(0,h.jsxs)("a",{href:"#/"+Ze.pages[a].cat+"/"+a,children:[(0,h.jsx)("small",{children:n[Ze.pages[a].cat][0]}),(0,h.jsx)("b",{children:wt(a,e)})]},a))})]})}function am(){let[e,t]=(0,I.useState)(Zc),[n,a]=(0,I.useState)(Kh),[o,s]=(0,I.useState)(()=>Bo.get("wm-docs-theme")||"auto"),[r,d]=(0,I.useState)(!1),i=Object.assign({},od.en,od[n]),p=Jh(n);(0,I.useEffect)(()=>{let y=()=>{t(Zc()),d(!1)};return window.addEventListener("hashchange",y),()=>window.removeEventListener("hashchange",y)},[]),(0,I.useEffect)(()=>{let y=()=>{let w=o==="dark"||o==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.setAttribute("data-theme",w?"dark":"light")};y();let k=matchMedia("(prefers-color-scheme: dark)");return k.addEventListener("change",y),()=>k.removeEventListener("change",y)},[o]),(0,I.useEffect)(()=>{document.documentElement.lang=n,document.title=(e.page?wt(e.page,n)+" - ":"")+"Warehouse Map - "+i.docs},[n,e.page]);let m=y=>{a(y),Bo.set("wm-docs-lang",y);let k=new URL(location.href);k.searchParams.set("lang",y),history.replaceState(null,"",k)},f=y=>{s(y),Bo.set("wm-docs-theme",y)},g=(y,k)=>{location.hash="#/"+y+"/"+k};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)("a",{className:"skip",href:"#main",children:i.skip}),(0,h.jsx)(Xh,{lang:n,setLang:m,theme:o,setTheme:f,t:i,onMenu:()=>d(!r),index:p,go:g}),(0,h.jsxs)("div",{className:"shell",children:[(0,h.jsx)(Zh,{route:e,lang:n,t:i,open:r,close:()=>d(!1)}),r&&(0,h.jsx)("div",{className:"scrim",onClick:()=>d(!1)}),(0,h.jsxs)("main",{id:"main",children:[e.page?(0,h.jsx)(tm,{route:e,lang:n,t:i}):(0,h.jsx)(nm,{lang:n,t:i}),(0,h.jsxs)("footer",{className:"foot",children:[(0,h.jsx)("span",{children:i.footer}),(0,h.jsx)("span",{children:fn.map(y=>y.name).join(" \xB7 ")})]})]})]})]})}(0,ep.createRoot)(document.getElementById("root")).render((0,h.jsx)(am,{}));})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
