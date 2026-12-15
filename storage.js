export const KEY='clf-c02-progress-v1';
const blank=()=>({attempts:{},cards:{},bookmarks:[],exams:[],lastMode:'home',theme:'dark',imports:[]});
export function load(){try{const x=JSON.parse(localStorage.getItem(KEY));return x&&typeof x==='object'?{...blank(),...x}:blank()}catch{return blank()}}
export let state=load();
export function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){alert('Unable to save progress: browser storage may be full. Export your progress.')}}
export function update(fn){fn(state);save()}
export function reset(){state=blank();save()}
export function importProgress(obj){if(!obj||typeof obj!=='object'||!obj.attempts||!obj.cards||!Array.isArray(obj.exams))throw Error('Invalid progress file');state={...blank(),...obj};save()}
export function download(name,text,type='application/json'){const a=document.createElement('a'),u=URL.createObjectURL(new Blob([text],{type}));a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
