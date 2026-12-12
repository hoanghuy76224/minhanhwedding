// Firebase web configuration is public; authorization is enforced by Firestore rules.
window.WEDDING_FIREBASE={apiKey:'AIzaSyDKojhw5-SFWukGSN_oSjw5vxJngrfIogo',authDomain:'vo-iu-dino-848d2.firebaseapp.com',projectId:'vo-iu-dino-848d2'};
let weddingFirebasePromise;
window.weddingFirebase=()=>weddingFirebasePromise ||= Promise.all([
  import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js'),
  import('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js')
]).then(([A,F])=>{const app=A.getApps().length?A.getApp():A.initializeApp(window.WEDDING_FIREBASE);return {A,F,app,db:F.getFirestore(app)};});
window.saveWeddingReply=async record=>{
  const {F,db}=await window.weddingFirebase();
  const {id,createdAt,...data}=record;
  await F.setDoc(F.doc(db,'rsvp_minhanh',id),{...data,createdAt:F.serverTimestamp()});
};
