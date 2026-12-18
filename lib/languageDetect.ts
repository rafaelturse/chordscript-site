import { DEFAULT_LANGUAGE, LANGUAGE_CODES, languagePath } from "@/lib/site";

export const LANGUAGE_CHOICE_KEY = "chordscript-lang";

const ALIASES: Record<string, string> = {
    pt: "pt-BR",
    no: "nb",
    nn: "nb",
    fil: "tl",
    iw: "he",
};

export function languageDetectScript(): string {
    const codes = JSON.stringify(LANGUAGE_CODES);
    const paths = JSON.stringify(Object.fromEntries(LANGUAGE_CODES.map((code) => [code, languagePath(code)])));
    const aliases = JSON.stringify(ALIASES);
    return `(function(){try{
var C=${codes},P=${paths},A=${aliases},K=${JSON.stringify(LANGUAGE_CHOICE_KEY)},D=${JSON.stringify(DEFAULT_LANGUAGE)};
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[data-lang-choice]");if(a){try{localStorage.setItem(K,a.getAttribute("data-lang-choice"))}catch(_){}}},true);
var seg=location.pathname.split("/")[1]||"";for(var c in P){if(P[c]&&P[c]===seg.toLowerCase())return}
function pick(t){if(!t)return null;var l=String(t).toLowerCase();for(var i=0;i<C.length;i++){if(C[i].toLowerCase()===l)return C[i]}var b=l.split("-")[0];if(A[b])return A[b];for(var j=0;j<C.length;j++){if(C[j].toLowerCase().split("-")[0]===b)return C[j]}return null}
var saved=null;try{saved=localStorage.getItem(K)}catch(_){}
var code=pick(saved);if(!code){var L=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language];for(var k=0;k<L.length&&!code;k++){code=pick(L[k])}}
if(!code||code===D||!P[code])return;
window.__chordscriptRedirect=true;location.replace("/"+P[code]+location.pathname+location.search+location.hash);
}catch(_){}})();`;
}
