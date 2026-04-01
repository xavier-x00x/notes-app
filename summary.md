Plan Aplikasi Pencatatan (Nuxt 4 & Firebase)
Fitur Utama (MVP)
• Autentikasi: Login via Google atau Email (Firebase Auth).

• Manajemen Catatan (CRUD): Tambah, baca, edit, dan hapus catatan.

• Real-time Sync: Sinkronisasi data langsung via Firestore.

• Kategori/Tag: Pengelompokan catatan.

• Search & Filter: Pencarian berdasarkan judul atau isi.

• Tampilan harus bisa desktop & mobile

Arsitektur Data (Cloud Firestore)
Koleksi `notes`: `userId`, `title`, `content`, `tags`, `isPinned`, `createdAt`, `updatedAt`.

Tech Stack
• Framework: Nuxt 4.

• Styling: Tailwind CSS + Shadcn Vue.

• State Management: Pinia.

• Database & Auth: Firebase / Vuefire.

Roadmap

1. Inisialisasi Project: Setup Nuxt 4 & Firebase.

2. Autentikasi: Implementasi login/logout & middleware.

3. Logic Database: CRUD dengan Real-time binding.

4. UI/UX: Rich Text Editor & Auto-save.

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
apiKey: "AIzaSyAAFCBxhSf2HTPgXk5ueKeVuL7o1ubcIY8",
authDomain: "my-notes-app-b1e75.firebaseapp.com",
projectId: "my-notes-app-b1e75",
storageBucket: "my-notes-app-b1e75.firebasestorage.app",
messagingSenderId: "861676894564",
appId: "1:861676894564:web:8b50b5b2db61d31648e271",
measurementId: "G-ZE86PBRW2V"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
