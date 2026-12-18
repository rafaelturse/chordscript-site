export const GA_MEASUREMENT_ID = "G-NYEY4SV3MX";

export const CONSENT_KEY = "chordscript-consent";

export const CONSENT_OPEN_EVENT = "chordscript-consent-open";

const PRODUCTION_HOSTS = ["chordscript.app", "www.chordscript.app"];

export function analyticsHeadScript(): string {
    return `(function(){try{
window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}window.gtag=gtag;
var g=null;try{g=localStorage.getItem(${JSON.stringify(CONSENT_KEY)})}catch(_){}
gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:g==="granted"?"granted":"denied"});
if(window.__chordscriptRedirect||${JSON.stringify(PRODUCTION_HOSTS)}.indexOf(location.hostname)<0)return;
gtag("js",new Date());gtag("config",${JSON.stringify(GA_MEASUREMENT_ID)});
var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+${JSON.stringify(GA_MEASUREMENT_ID)};document.head.appendChild(s);
}catch(_){}})();`;
}
