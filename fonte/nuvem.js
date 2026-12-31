import{initializeApp}from'firebase/app';
import{initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserPopupRedirectResolver,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged}from'firebase/auth';
import{getFirestore,doc,getDoc,runTransaction,serverTimestamp}from'firebase/firestore/lite';
const app=initializeApp({apiKey:'AIzaSyCx3499Xz0kYtCrmL0rQkC8qrWSQlE46zs',authDomain:'inastickers.firebaseapp.com',projectId:'inastickers',storageBucket:'inastickers.firebasestorage.app',messagingSenderId:'302113860563',appId:'1:302113860563:web:fdf023f52c15309d111d26'});
const auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver}),db=getFirestore(app),meu=uid=>doc(db,'progresso',uid);
const dados=s=>s.exists()?{rev:s.data().rev,estado:s.data().estado,id:s.data().id}:null;
window.NUVEM={
  ouve:f=>onAuthStateChanged(auth,u=>f(u?{uid:u.uid,email:u.email||u.displayName||''}:null)),
  entra(){const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,p)},
  sai:()=>signOut(auth),
  le:async uid=>dados(await getDoc(meu(uid))),
  /* só grava por cima da versão que este dispositivo conhecia */
  grava:(uid,rev,estado,id)=>runTransaction(db,async t=>{const r=dados(await t.get(meu(uid)));if((r?.rev||0)!==rev)return{conflito:true};t.set(meu(uid),{rev:rev+1,estado,id,quando:serverTimestamp()});return{rev:rev+1}})
};
