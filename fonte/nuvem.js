import{initializeApp}from'firebase/app';
import{initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserPopupRedirectResolver,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged}from'firebase/auth';
import{getFirestore,doc,getDoc,getDocs,setDoc,deleteDoc,collection,query,where,runTransaction,serverTimestamp}from'firebase/firestore/lite';
const app=initializeApp({apiKey:'AIzaSyCx3499Xz0kYtCrmL0rQkC8qrWSQlE46zs',authDomain:'inastickers.firebaseapp.com',projectId:'inastickers',storageBucket:'inastickers.firebasestorage.app',messagingSenderId:'302113860563',appId:'1:302113860563:web:fdf023f52c15309d111d26'});
const auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver}),db=getFirestore(app),meu=uid=>doc(db,'progresso',uid);
const dados=s=>s.exists()?{rev:s.data().rev,estado:s.data().estado,id:s.data().id}:null,lido=s=>s.exists()?s.data():null;
const troca=par=>doc(db,'trocas',par),feita=(par,n)=>doc(db,'trocas',par,'feitas',String(n));
const igual=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>v===b[i]);
const meus=async(c,uid)=>(await getDocs(query(collection(db,c),where('u','array-contains',uid)))).docs.map(d=>({id:d.id,...d.data()}));
window.NUVEM={
  ouve:f=>onAuthStateChanged(auth,u=>f(u?{uid:u.uid,email:u.email||u.displayName||''}:null)),
  entra(){const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,p)},
  sai:()=>signOut(auth),
  le:async uid=>dados(await getDoc(meu(uid))),
  /* só grava por cima da versão que este dispositivo conhecia */
  grava:(uid,rev,estado,id)=>runTransaction(db,async t=>{const r=dados(await t.get(meu(uid)));if((r?.rev||0)!==rev)return{conflito:true};t.set(meu(uid),{rev:rev+1,estado,id,quando:serverTimestamp()});return{rev:rev+1}}),

  /* amigos: perfis/{uid} só se lê entre amigos; amizades/{uidA_uidB} nasce de um convite */
  publica:(uid,p)=>setDoc(doc(db,'perfis',uid),{...p,quando:serverTimestamp()}),
  perfil:async uid=>lido(await getDoc(doc(db,'perfis',uid))),
  amizades:uid=>meus('amizades',uid),
  convida:(codigo,uid,nome)=>setDoc(doc(db,'convites',codigo),{de:uid,nome,quando:serverTimestamp()}),
  async convite(codigo){const d=lido(await getDoc(doc(db,'convites',codigo)));return d&&{de:d.de,nome:d.nome,dias:(Date.now()-d.quando.toMillis())/864e5}},
  liga:(par,codigo)=>setDoc(doc(db,'amizades',par),{u:par.split('_'),codigo,quando:serverTimestamp()}),
  desliga:par=>deleteDoc(doc(db,'amizades',par)),

  /* trocas/{par}: n = número da troca em aberto; p = a proposta em cima da mesa, {uid de quem a fez: {da, quer}}, uma só; x = quem fechou a última sem troca.
     Uma contraproposta substitui a do outro; ao aceitar, a troca fica escrita em feitas/{n}. vista = a proposta do outro que estava no ecrã */
  trocas:uid=>meus('trocas',uid),
  feita:async(par,n)=>lido(await getDoc(feita(par,n))),
  propoe:(par,uid,n,da,quer,vista)=>runTransaction(db,async t=>{const u=par.split('_'),ot=u[0]===uid?u[1]:u[0],r=lido(await t.get(troca(par))),o=r?.p?.[ot];
    if((r?.n||0)!==n||!!o!==!!vista||o&&!(igual(o.da,vista.da)&&igual(o.quer,vista.quer)))return{mudou:true};t.set(troca(par),{u,n,p:{[uid]:{da,quer}}});return{ok:true}}),
  aceita:(par,uid,n,da,quer)=>runTransaction(db,async t=>{const u=par.split('_'),ot=u[0]===uid?u[1]:u[0],r=lido(await t.get(troca(par))),o=r?.p?.[ot];
    if(!o||r.n!==n||!igual(o.da,quer)||!igual(o.quer,da))return{mudou:true};t.set(feita(par,n),{n,da:{[uid]:da,[ot]:quer},quando:serverTimestamp()});t.set(troca(par),{u,n:n+1,p:{}});return{ok:true}}),
  /* retira a minha ou rejeita a do outro */
  fecha:(par,uid,n)=>runTransaction(db,async t=>{const r=lido(await t.get(troca(par)));if(!r||r.n!==n)return{mudou:!!r};t.set(troca(par),{u:r.u,n,p:{},x:uid});return{ok:true}})
};
