/* Connects the board to Firebase. The secret board code comes from the link (#...) and is never stored in this repository. */
(function(){
"use strict";
var code="";
var m=/^#([A-Za-z0-9_-]{6,})$/.exec(location.hash);
try{if(m){code=m[1];localStorage.setItem("tb.code",code)}else code=localStorage.getItem("tb.code")||""}catch(e){if(m) code=m[1]}
function say(t){function f(){var d=document.createElement("div");d.textContent=t;d.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:999;background:#B3261E;color:#fff;padding:12px 14px;border-radius:10px;font:15px system-ui;text-align:center";document.body.appendChild(d)}
  if(document.body) f();else addEventListener("DOMContentLoaded",f)}
if(!code){say("Open the board with the full link you were given.");return}
firebase.initializeApp({apiKey:"AIzaSyAA5ZV0HFdLrWpmQBOehZsAZcpDBzvQIag",authDomain:"zm-team-task-board.firebaseapp.com",projectId:"zm-team-task-board",appId:"1:942707708440:web:0a43fa344971cae608e96d"});
var fs=firebase.firestore();
var base=fs.collection("spaces").doc(code);
function ref(path){var p=path.split("/");return base.collection(p[0]).doc(p.slice(1).join("_"))}
/* Each document is kept as one text field, so size and nesting limits on fields never bite. */
function wrap(s){var raw=s.exists?s.data().j:null;return {id:s.id,exists:typeof raw==="string",metadata:s.metadata,data:function(){return typeof raw==="string"?JSON.parse(raw):undefined}}}
var kept={};
function offline(){return navigator.onLine===false}
var told=0;
function refuse(){if(Date.now()-told>4000){told=Date.now();var d=document.createElement("div");d.textContent="You\u2019re offline. Changes to other people\u2019s lists, names and PINs need internet.";d.style.cssText="position:fixed;left:12px;right:12px;bottom:56px;z-index:999;background:#5A3B00;color:#fff;padding:12px 14px;border-radius:10px;font:14px system-ui;text-align:center";document.body.appendChild(d);setTimeout(function(){d.remove()},4000)}return Promise.reject(new Error("offline"))}
/* last answer from the server, so the board can open with no internet */
function saveCache(n,docs){try{localStorage.setItem("tb.cache."+n,JSON.stringify(docs.map(function(d){return [d.id,d.data()]})))}catch(e){}}
function readCache(n){try{var a=JSON.parse(localStorage.getItem("tb.cache."+n)||"null");return a&&a.map(function(x){return {id:x[0],exists:true,metadata:{fromCache:true},data:function(){return JSON.parse(JSON.stringify(x[1]))}}})}catch(e){return null}}
function keepCopy(r,id){
  /* One copy of a list per hour, taken before it changes. The database rules never allow these to be edited or deleted. */
  var key=id+"_"+new Date().toISOString().slice(0,13);
  if(kept[key]) return;kept[key]=1;
  r.get().then(function(s){if(!s.exists) return;return base.collection("history").doc(key).set({j:s.data().j,at:Date.now()})}).catch(function(){});
}
function doc(path){
  var r=ref(path),isList=path.indexOf("boards/")===0;
  return {
    get:function(){if(offline()) return Promise.reject(new Error("offline"));return r.get({source:"server"}).then(wrap)},
    set:function(data){if(offline()) return path.indexOf("boards-backup/")===0?Promise.reject(new Error("offline")):refuse();if(isList) keepCopy(r,r.id);return r.set({j:JSON.stringify(data),at:Date.now()})},
    onSnapshot:function(ok,bad){var last;return r.onSnapshot({includeMetadataChanges:true},function(s){
      /* "Not there" from an empty local cache is not an answer: wait for the server. */
      if(!s.exists&&s.metadata.fromCache) return;
      var k=[s.metadata.fromCache,s.metadata.hasPendingWrites,s.exists?s.data().j:""].join("|");if(k===last) return;last=k;ok(wrap(s))},bad)}
  };
}
function collection(name){
  return {
    doc:function(d){return doc(name+"/"+d)},
    onSnapshot:function(ok,bad){var last,live=false;var c=readCache(name);if(c) setTimeout(function(){if(!live) ok({docs:c,metadata:{fromCache:true}})},0);return base.collection(name).onSnapshot({includeMetadataChanges:true},function(s){
      if(s.metadata.fromCache&&(last===undefined)) return;
      live=true;var docs=s.docs.map(wrap).filter(function(d){return d.exists});if(!s.metadata.fromCache) saveCache(name,docs);
      var k=JSON.stringify(docs.map(function(d){return [d.id,d.data()]}));if(k===last) return;last=k;ok({docs:docs,metadata:s.metadata})},bad)}
  };
}
var db={doc:doc,collection:collection};
window.claude={use:function(n){return Promise.resolve(n==="db"?db:null)}};
})();
