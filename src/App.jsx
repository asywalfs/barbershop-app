import React, { useState, useEffect } from 'react';

// Firebase Imports
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  signInWithCustomToken,
  signInAnonymously,
  onAuthStateChanged
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  onSnapshot,
  updateDoc
} from 'firebase/firestore';

// =========================================================
// KOMPONEN IKON SVG INLINE (Mencegah Duplikasi Instance React)
// =========================================================
const ScissorsIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <line x1="9.8" y1="8.2" x2="21" y2="19" />
    <line x1="9.8" y1="15.8" x2="21" y2="5" />
  </svg>
);

const CalendarIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const AwardIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
);

const UserIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const ClockIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const ChevronRightIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ChevronLeftIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const StarIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const CheckCircleIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const SparklesIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
  </svg>
);

const TrendingUpIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const AlertCircleIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const MessageSquareIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const RefreshCwIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 4 23 10 17 10" />
    <polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
);

const GiftIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 12 20 22 4 22 4 12" />
    <rect x="2" y="7" width="20" height="5" />
    <line x1="12" y1="22" x2="12" y2="7" />
    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
  </svg>
);

const ShieldCheckIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 11 11 13 15 9" />
  </svg>
);

const CheckIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const WifiIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <line x1="12" y1="20" x2="12.01" y2="20" />
  </svg>
);

const WifiOffIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="1" y1="1" x2="23" y2="23" />
    <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
    <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
    <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
    <path d="M1.42 9a15.91 15.91 0 0 1 4.7-3.16" />
    <path d="M8.53 16.11a6 6 0 0 1 5.13-1.17" />
    <line x1="12" y1="20" x2="12.01" y2="20" />
  </svg>
);

const UsersIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

// =========================================================
// SISTEM DETEKSI DAN FALLBACK KONFIGURASI FIREBASE (ROBUST)
// =========================================================
// Mendeteksi apakah sistem preview menyediakan konfigurasi lingkungan yang valid
const envConfig = typeof __firebase_config !== 'undefined' && __firebase_config
  ? JSON.parse(__firebase_config)
  : null;

// Jika sistem preview memiliki API Key yang valid dan tidak kosong, gunakan itu. 
// Jika kosong (seperti di mode editor default), otomatis gunakan Firebase Barbershop asli Anda!
const useEnvConfig = envConfig && envConfig.apiKey && envConfig.apiKey !== "";

const firebaseConfig = useEnvConfig
  ? envConfig
  : {
    apiKey: "AIzaSyCwnRCCyM8FlPkxK9aQd_lrmnUGaQtvkgU",
    authDomain: "barbershop-app-2cd70.firebaseapp.com",
    projectId: "barbershop-app-2cd70",
    storageBucket: "barbershop-app-2cd70.firebasestorage.app",
    messagingSenderId: "1066313947044",
    appId: "1:1066313947044:web:c077a7888149d933a05331"
  };

// Verifikasi format dasar konfigurasi
const isFirebaseConfigured = firebaseConfig.apiKey &&
  firebaseConfig.apiKey !== "" &&
  firebaseConfig.apiKey !== "AIzaSyCwnRCCyM8FlPkxK9aQd_lrmnUGaQtvkgU";

let app, auth, db;
let useFirebase = false;
let firebaseInitError = null;

// Menggunakan try-catch agar TIDAK TERJADI LAYAR PUTIH KOSONG meskipun konfigurasi salah
if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    useFirebase = true;
  } catch (err) {
    console.error("Firebase Gagal Memuat:", err);
    firebaseInitError = err.message || String(err);
    useFirebase = false;
  }
}

// Static Data
const SERVICES = [
  { id: 's1', name: 'Gentleman Haircut', price: 80000, duration: '45 mnt', points: 20, desc: 'Potong rambut premium, cuci rambut, pijat handuk hangat, & styling pomade.' },
  { id: 's2', name: 'Haircut & Beard Trim', price: 110000, duration: '60 mnt', points: 30, desc: 'Paket lengkap potong rambut dan cukur/merapikan jenggot kumis.' },
  { id: 's3', name: 'Premium Hair Spa & Mask', price: 90000, duration: '45 mnt', points: 25, desc: 'Perawatan kulit kepala, pijat relaksasi, dan masker vitamin rambut.' },
  { id: 's4', name: 'Father & Son Pack', price: 130000, duration: '75 mnt', points: 40, desc: 'Momen bonding potong rambut bersama anak tercinta dengan harga spesial.' }
];

const BARBERS = [
  { id: 'b1', name: 'Rian Wijaya', role: 'Master Barber', rating: 4.9, reviews: 142, photo: '👨‍🦱', specialty: 'Fade, Pompadour, Undercut' },
  { id: 'b2', name: 'Fandi Ahmad', role: 'Senior Barber', rating: 4.8, reviews: 98, photo: '👨', specialty: 'Classic Cuts, Beard Sculpting' },
  { id: 'b3', name: 'Hendra Kusuma', role: 'Junior Barber', rating: 4.7, reviews: 64, photo: '👦', specialty: 'Modern Buzz Cut, Textured Crop' }
];

const REWARDS = [
  { id: 'r1', name: 'Gratis Shaving & Beard Trim', pointsRequired: 100, icon: '🪒' },
  { id: 'r2', name: 'Diskon 50% Gentleman Haircut', pointsRequired: 150, icon: '✂️' },
  { id: 'r3', name: 'Gratis Premium Hair Spa', pointsRequired: 200, icon: '💆‍♂️' }
];

const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00', '19:00', '20:00'
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cloudSynced, setCloudSynced] = useState(false);
  const [firebaseError, setFirebaseError] = useState(firebaseInitError);

  // Default User State
  const [userProfile, setUserProfile] = useState({
    name: 'Budi Santoso',
    phone: '081234567890',
    points: 120,
    membership: 'VIP Silver',
    lastVisit: '2026-06-03',
    favoriteBarberId: 'b1',
    favoriteServiceId: 's1',
    hairHistory: [
      { date: '03 Juni 2026', barber: 'Rian Wijaya', service: 'Gentleman Haircut', notes: 'Fade samping tipis 2mm, bagian atas disisakan 5cm bertekstur, styling Matte Clay.' }
    ]
  });

  // Database Koleksi Global Mockup
  const [allUserProfiles, setAllUserProfiles] = useState([
    {
      uid: 'local-user',
      name: 'Budi Santoso',
      phone: '081234567890',
      points: 120,
      membership: 'VIP Silver',
      lastVisit: '2026-06-03',
      favoriteBarberId: 'b1',
      favoriteServiceId: 's1',
      hairHistory: [
        { date: '03 Juni 2026', barber: 'Rian Wijaya', service: 'Gentleman Haircut', notes: 'Fade samping tipis 2mm, bagian atas disisakan 5cm bertekstur, styling Matte Clay.' }
      ]
    }
  ]);
  const [bookings, setBookings] = useState([
    {
      id: 'bk-9921',
      userId: 'local-user',
      clientName: 'Budi Santoso',
      service: 'Gentleman Haircut',
      barber: 'Rian Wijaya',
      date: '2026-06-26',
      time: '14:00',
      status: 'Mendatang',
      pointsEarned: 20
    }
  ]);

  // Form onboarding user baru
  const [registerName, setRegisterName] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [showRegisterScreen, setShowRegisterScreen] = useState(false);

  // Booking Wizard States
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [useLoyaltyReward, setUseLoyaltyReward] = useState(null);

  // Modal State
  const [modalMessage, setModalMessage] = useState(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');

  // Admin Panel States
  const [selectedClientUid, setSelectedClientUid] = useState('local-user');
  const [adminNoteInput, setAdminNoteInput] = useState('');
  const [adminBarberSelect, setAdminBarberSelect] = useState('Rian Wijaya');
  const [adminServiceSelect, setAdminServiceSelect] = useState('Gentleman Haircut');

  // Bersihkan ID Aplikasi
  const appId = typeof __app_id !== 'undefined' ? __app_id : 'barbershop-retention-app';
  const cleanAppId = appId.split('/')[0];

  // ==========================================
  // 1. OTENTIKASI AWAN
  // ==========================================
  useEffect(() => {
    if (!useFirebase || !auth) {
      setUser({ uid: 'local-user' });
      setLoading(false);
      return;
    }

    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Firebase auth error:", err);
        setFirebaseError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      }
    });

    return () => unsubscribe();
  }, []);

  // ==========================================
  // 2. REAL-TIME DATA SYNC
  // ==========================================
  useEffect(() => {
    if (!useFirebase || !user || user.uid === 'local-user' || !db) return;

    // Sinkronisasi Profile
    const profileRef = doc(db, 'artifacts', cleanAppId, 'public', 'data', 'userProfiles', user.uid);
    const unsubProfile = onSnapshot(profileRef, (docSnap) => {
      if (docSnap.exists()) {
        setUserProfile(docSnap.data());
        setShowRegisterScreen(false);
      } else {
        setShowRegisterScreen(true);
      }
      setCloudSynced(true);
      setFirebaseError(null); // Bersihkan error jika berhasil sinkron
    }, (err) => {
      console.error("Gagal sinkronisasi profil:", err);
      setCloudSynced(false);
    });

    // Sinkronisasi Seluruh Booking
    const bookingsCol = collection(db, 'artifacts', cleanAppId, 'public', 'data', 'bookings');
    const unsubBookings = onSnapshot(bookingsCol, (snapshot) => {
      const list = [];
      snapshot.forEach(d => {
        list.push({ id: d.id, ...d.data() });
      });
      setBookings(list);
    }, (err) => {
      console.error("Gagal sinkronisasi data booking:", err);
    });

    // Sinkronisasi Semua Pelanggan (Untuk Panel Admin)
    const allUsersCol = collection(db, 'artifacts', cleanAppId, 'public', 'data', 'userProfiles');
    const unsubAllUsers = onSnapshot(allUsersCol, (snapshot) => {
      const usersList = [];
      snapshot.forEach(d => {
        usersList.push({ uid: d.id, ...d.data() });
      });
      setAllUserProfiles(usersList);
    }, (err) => {
      console.error("Gagal sinkronisasi list user:", err);
    });

    return () => {
      unsubProfile();
      unsubBookings();
      unsubAllUsers();
    };
  }, [user]);

  // Fungsi Pendaftaran Pengguna Baru
  const handleRegister = async (e) => {
    e.preventDefault();
    if (!registerName.trim() || !registerPhone.trim()) return;

    const newProfile = {
      uid: user ? user.uid : 'local-user',
      name: registerName,
      phone: registerPhone,
      points: 120,
      membership: 'VIP Silver',
      lastVisit: '2026-06-03',
      favoriteBarberId: 'b1',
      favoriteServiceId: 's1',
      hairHistory: [
        { date: '03 Juni 2026', barber: 'Rian Wijaya', service: 'Gentleman Haircut', notes: 'Fade samping tipis 2mm, bagian atas disisakan 5cm bertekstur, styling Matte Clay.' }
      ]
    };

    if (useFirebase && user && user.uid !== 'local-user' && db) {
      try {
        const profileRef = doc(db, 'artifacts', cleanAppId, 'public', 'data', 'userProfiles', user.uid);
        await setDoc(profileRef, newProfile);
        setShowRegisterScreen(false);
        triggerModal('Pendaftaran Berhasil! 🎉', `Selamat datang ${registerName}! Profil awan Anda telah aktif.`);
      } catch (err) {
        console.error("Error pendaftaran cloud:", err);
      }
    } else {
      setUserProfile(newProfile);
      setAllUserProfiles([newProfile]);
      setSelectedClientUid('local-user');
      setShowRegisterScreen(false);
      triggerModal('Pendaftaran Berhasil! 📴', `Selamat datang ${registerName}! Berjalan lancar di mode Sandbox Offline.`);
    }
  };

  const daysSinceLastVisit = () => {
    if (!userProfile.lastVisit) return 0;
    const lastDate = new Date(userProfile.lastVisit);
    const today = new Date('2026-06-24');
    const diffTime = Math.abs(today - lastDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const handleQuickRebook = () => {
    const lastService = SERVICES.find(s => s.id === userProfile.favoriteServiceId) || SERVICES[0];
    const lastBarber = BARBERS.find(b => b.id === userProfile.favoriteBarberId) || BARBERS[0];

    setSelectedService(lastService);
    setSelectedBarber(lastBarber);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const formattedTomorrow = tomorrow.toISOString().split('T')[0];
    setSelectedDate(formattedTomorrow);
    setSelectedTime('10:00');

    setBookingStep(3);
    setActiveTab('book');
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();
    if (!selectedService || !selectedBarber || !selectedDate || !selectedTime) {
      triggerModal('Kesalahan', 'Harap isi semua data pemesanan dengan lengkap.');
      return;
    }

    const bookingId = `bk-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking = {
      id: bookingId,
      userId: user ? user.uid : 'local-user',
      clientName: userProfile.name,
      service: selectedService.name,
      barber: selectedBarber.name,
      date: selectedDate,
      time: selectedTime,
      status: 'Mendatang',
      pointsEarned: selectedService.points
    };

    let pointChange = selectedService.points;
    if (useLoyaltyReward) {
      pointChange = -useLoyaltyReward.pointsRequired;
    }
    const finalPoints = Math.max(0, userProfile.points + pointChange);

    if (useFirebase && user && user.uid !== 'local-user' && db) {
      try {
        const bookingDocRef = doc(db, 'artifacts', cleanAppId, 'public', 'data', 'bookings', bookingId);
        await setDoc(bookingDocRef, newBooking);

        const profileRef = doc(db, 'artifacts', cleanAppId, 'public', 'data', 'userProfiles', user.uid);
        await updateDoc(profileRef, {
          points: finalPoints,
          favoriteBarberId: selectedBarber.id,
          favoriteServiceId: selectedService.id
        });

        triggerModal('Pemesanan Berhasil! 🎉', 'Jadwal Anda berhasil tersimpan secara aman di database awan.');
      } catch (err) {
        console.error("Gagal simpan ke cloud:", err);
      }
    } else {
      setBookings([newBooking, ...bookings]);
      setUserProfile(prev => ({
        ...prev,
        points: finalPoints,
        favoriteBarberId: selectedBarber.id,
        favoriteServiceId: selectedService.id
      }));
      triggerModal('Pemesanan Tersimpan! 📴', 'Jadwal disimpan di memori browser Anda (Mode Offline).');
    }

    setSelectedService(null);
    setSelectedBarber(null);
    setSelectedDate('');
    setSelectedTime('');
    setUseLoyaltyReward(null);
    setBookingStep(1);
    setActiveTab('home');
  };

  const handleRedeemReward = async (reward) => {
    if (userProfile.points >= reward.pointsRequired) {
      setUseLoyaltyReward(reward);
      setSelectedService(SERVICES[0]);
      setBookingStep(1);
      setActiveTab('book');
      triggerModal('Voucher Dipilih!', `Silakan selesaikan booking. Benefit "${reward.name}" akan diterapkan langsung.`);
    } else {
      triggerModal('Poin Kurang', `Anda memerlukan ${reward.pointsRequired - userProfile.points} poin lagi.`);
    }
  };

  const handleAddAdminNote = async (e) => {
    e.preventDefault();
    if (!adminNoteInput.trim() || !selectedClientUid) {
      triggerModal('Kesalahan', 'Silakan pilih pelanggan dan ketik formula catatannya.');
      return;
    }

    const newHistoryEntry = {
      date: 'Hari Ini (Simulasi)',
      barber: adminBarberSelect,
      service: adminServiceSelect,
      notes: adminNoteInput
    };

    if (useFirebase && selectedClientUid !== 'local-user' && db) {
      try {
        const clientDocRef = doc(db, 'artifacts', cleanAppId, 'public', 'data', 'userProfiles', selectedClientUid);
        const targetProfile = allUserProfiles.find(u => u.uid === selectedClientUid);
        const updatedHistory = [newHistoryEntry, ...(targetProfile?.hairHistory || [])];

        await updateDoc(clientDocRef, {
          hairHistory: updatedHistory,
          lastVisit: '2026-06-24'
        });

        setAdminNoteInput('');
        triggerModal('Formula Awan Disimpan! 💾', 'Formula rambut terbaru sukses tersimpan di database awan pelanggan.');
      } catch (err) {
        console.error("Error update cloud history:", err);
      }
    } else {
      const updatedHistory = [newHistoryEntry, ...userProfile.hairHistory];
      setUserProfile(prev => ({
        ...prev,
        hairHistory: updatedHistory,
        lastVisit: '2026-06-24'
      }));
      setAdminNoteInput('');
      triggerModal('Formula Tersimpan! 📴', 'Catatan rambut disimpan secara lokal di memori browser.');
    }
  };

  const handleSubscribeVIP = async () => {
    if (useFirebase && user && user.uid !== 'local-user' && db) {
      try {
        const profileRef = doc(db, 'artifacts', cleanAppId, 'public', 'data', 'userProfiles', user.uid);
        await updateDoc(profileRef, { membership: 'VIP Unlimited Gold' });
      } catch (err) {
        console.error(err);
      }
    } else {
      setUserProfile(prev => ({ ...prev, membership: 'VIP Unlimited Gold' }));
    }
    triggerModal('VIP Aktif! 💎', 'Terima kasih telah bergabung di skema retensi keanggotaan VIP Gold kami.');
  };

  const handleSendFeedback = async () => {
    const finalPoints = userProfile.points + 10;
    if (useFirebase && user && user.uid !== 'local-user' && db) {
      try {
        const profileRef = doc(db, 'artifacts', cleanAppId, 'public', 'data', 'userProfiles', user.uid);
        await updateDoc(profileRef, { points: finalPoints });
      } catch (err) {
        console.error(err);
      }
    } else {
      setUserProfile(prev => ({ ...prev, points: finalPoints }));
    }
    setShowFeedbackModal(false);
    setFeedbackText('');
    triggerModal('Terima Kasih! ❤️', 'Masukan Anda tersimpan. Anda mendapatkan bonus +10 Poin Ganteng!');
  };

  const triggerModal = (title, message) => {
    setModalMessage({ title, message });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center text-zinc-100 p-6">
        <div className="bg-amber-500 text-zinc-950 p-4 rounded-full font-bold shadow-xl mb-4 animate-bounce">
          <ScissorsIcon className="w-8 h-8" />
        </div>
        <p className="text-sm font-semibold text-zinc-400">Menghubungkan ke Pusat Sistem...</p>
      </div>
    );
  }

  if (showRegisterScreen) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col justify-center items-center p-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-6 shadow-2xl">
          <div className="text-center">
            <div className="bg-amber-500 text-zinc-950 p-3 rounded-2xl font-bold w-12 h-12 mx-auto flex items-center justify-center mb-3">
              <ScissorsIcon className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-black text-white">Profil Baru GentlemanCut</h2>
            <p className="text-xs text-zinc-400 mt-1">Lengkapi data Anda sekali saja untuk mengaktifkan sistem booking cerdas.</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">Nama Lengkap:</label>
              <input
                type="text"
                required
                placeholder="Contoh: Budi Santoso"
                value={registerName}
                onChange={(e) => setRegisterName(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase mb-1">Nomor WhatsApp:</label>
              <input
                type="tel"
                required
                placeholder="Contoh: 081234567890"
                value={registerPhone}
                onChange={(e) => setRegisterPhone(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold py-3 rounded-xl transition text-sm"
            >
              Aktifkan Akun & Klaim Bonus
            </button>
          </form>
        </div>
      </div>
    );
  }

  const myBookings = bookings.filter(b => b.userId === (user ? user.uid : 'local-user'));

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col justify-between pb-16 md:pb-0">

      {/* Banner Warning jika Firebase Config Terpotong / Salah */}
      {firebaseError && (
        <div className="bg-rose-600 text-white text-center py-3 px-4 text-xs font-bold flex flex-col justify-center items-center gap-1.5 border-b border-rose-800 shadow-lg">
          <div className="flex items-center gap-2">
            <AlertCircleIcon className="w-5 h-5 shrink-0 animate-bounce text-white" />
            <span><strong>GANGGUAN KONEKSI FIREBASE!</strong> ({firebaseError})</span>
          </div>
          <span className="text-zinc-200 font-normal max-w-2xl">
            Sistem gagal memverifikasi kredensial database Anda. Saat ini sistem secara aman dialihkan ke <strong>Mode Demo Offline (Lokal)</strong> sehingga Anda tetap dapat mencoba seluruh alur booking secara normal.
          </span>
        </div>
      )}

      {/* Banner Notifikasi Mode Sandbox */}
      {!useFirebase && !firebaseError && (
        <div className="bg-amber-500 text-zinc-950 text-center py-2 px-4 text-xs font-bold flex items-center justify-center gap-2">
          <AlertCircleIcon className="w-4 h-4 shrink-0" />
          <span>Anda sedang di <strong>Mode Sandbox Offline</strong> (Firebase belum terhubung). Semua fitur dapat diuji coba secara lokal!</span>
        </div>
      )}

      {/* Header Utama */}
      <header className="sticky top-0 z-40 bg-zinc-900/90 backdrop-blur-md border-b border-zinc-800 py-4 px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 text-zinc-950 p-2.5 rounded-xl font-bold shadow-lg shadow-amber-500/20">
            <ScissorsIcon className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
              GENTLEMAN<span className="text-amber-500">CUT</span>
            </h1>
            <p className="text-xs text-zinc-400 font-medium tracking-wide flex items-center gap-1.5">
              <span>SISTEM RETENSI CERDAS</span>
              {cloudSynced ? (
                <span className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                  <WifiIcon className="w-3 h-3 text-emerald-400" /> CLOUD SYNC
                </span>
              ) : (
                <span className="flex items-center gap-1 text-amber-400 text-[10px] font-bold bg-amber-500/10 px-1.5 py-0.5 rounded">
                  <WifiOffIcon className="w-3 h-3" /> DEMO OFFLINE
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-2">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === 'home' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-300 hover:bg-zinc-800'}`}
          >
            Beranda
          </button>
          <button
            onClick={() => { setActiveTab('book'); setBookingStep(1); }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === 'book' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-300 hover:bg-zinc-800'}`}
          >
            Pesan Kursi
          </button>
          <button
            onClick={() => setActiveTab('loyalty')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === 'loyalty' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-300 hover:bg-zinc-800'}`}
          >
            Poin & Reward
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${activeTab === 'profile' ? 'bg-amber-500 text-zinc-950 shadow-md' : 'text-zinc-300 hover:bg-zinc-800'}`}
          >
            Profil Gaya
          </button>
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 border ${activeTab === 'admin' ? 'bg-zinc-100 text-zinc-900 border-white' : 'text-zinc-400 border-zinc-700 hover:bg-zinc-800'}`}
          >
            🛠️ Panel Barber
          </button>
        </nav>

        {/* User Quick Info */}
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs text-zinc-400 font-medium">Hai, {userProfile.name || 'Pelanggan'}</p>
            <p className="text-sm font-bold text-amber-500 flex items-center gap-1 justify-end">
              <AwardIcon className="w-4 h-4 text-amber-500" /> {userProfile.points} Poin
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-zinc-950 font-extrabold border-2 border-zinc-800 shadow-md">
            {userProfile.name ? userProfile.name.slice(0, 2).toUpperCase() : 'GC'}
          </div>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 md:p-6">

        {/* ========================================================= */}
        {/* TAB 1: HOME */}
        {/* ========================================================= */}
        {activeTab === 'home' && (
          <div className="space-y-6 animate-fadeIn">

            {/* NOTIFIKASI PINTAR RETENSI */}
            {daysSinceLastVisit() >= 21 && (
              <div className="bg-gradient-to-r from-amber-950 to-zinc-900 border border-amber-500/40 rounded-2xl p-5 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 opacity-5 pointer-events-none">
                  <ScissorsIcon className="w-48 h-48 text-amber-500" />
                </div>
                <div className="flex gap-4 items-start">
                  <div className="bg-amber-500/10 text-amber-400 p-3 rounded-xl border border-amber-500/20">
                    <ClockIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Waktunya Cukur Kembali, Bro! ✂️</h3>
                    <p className="text-sm text-zinc-300 mt-1 max-w-xl">
                      Sudah <span className="font-bold text-amber-400">{daysSinceLastVisit()} hari</span> berlalu sejak kunjungan terakhir Anda pada <span className="underline">{userProfile.lastVisit}</span>. Berdasarkan profil rambut Anda, sekarang adalah waktu terbaik untuk merapikannya agar tetap terlihat prima.
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleQuickRebook}
                  className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold px-6 py-3 rounded-xl transition duration-300 flex items-center gap-2 shadow-lg shadow-amber-500/20 text-sm whitespace-nowrap self-stretch md:self-auto justify-center"
                >
                  <RefreshCwIcon className="w-4 h-4" /> Re-booking Cepat
                </button>
              </div>
            )}

            {/* Loyalty Points Mini-card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Loyalitas Progress */}
              <div className="md:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6 relative overflow-hidden shadow-lg flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <span className="text-xs font-bold tracking-wider text-amber-500 uppercase">PROGRAM LOYALITAS</span>
                      <h4 className="text-2xl font-black text-white mt-1">Poin Ganteng Anda</h4>
                    </div>
                    <div className="bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-700 text-xs font-bold text-zinc-300 flex items-center gap-1">
                      <ShieldCheckIcon className="w-3.5 h-3.5 text-amber-500" /> {userProfile.membership}
                    </div>
                  </div>

                  <div className="flex items-baseline gap-2 my-4">
                    <span className="text-5xl font-black text-white">{userProfile.points}</span>
                    <span className="text-zinc-400 text-sm font-semibold">Poin</span>
                  </div>

                  <div className="w-full bg-zinc-800 rounded-full h-3 mb-2">
                    <div
                      className="bg-gradient-to-r from-amber-600 to-amber-400 h-3 rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min((userProfile.points / 200) * 100, 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between text-xs font-bold text-zinc-400">
                    <span>0 Poin</span>
                    <span className="text-amber-500">Kumpulkan poin terus untuk klaim free hair spa!</span>
                    <span>200 Poin</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/60 flex flex-wrap gap-3 items-center justify-between">
                  <p className="text-xs text-zinc-400 max-w-xs">Setiap potong rambut dapat +20 poin. Tukarkan poin dengan potongan harga melimpah.</p>
                  <button
                    onClick={() => setActiveTab('loyalty')}
                    className="text-amber-500 hover:text-amber-400 text-sm font-bold flex items-center gap-1 transition"
                  >
                    Lihat Katalog Reward <ChevronRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* VIP Subscription Card */}
              <div className="bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between relative">
                <div className="absolute right-3 top-3 bg-amber-500/10 text-amber-500 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-amber-500/20">
                  REKOMENDASI RETENSI
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white flex items-center gap-2">
                    <SparklesIcon className="w-5 h-5 text-amber-500" /> Paket Langganan VIP
                  </h4>
                  <p className="text-xs text-zinc-400 mt-1">Cukur sepuasnya tanpa mikir biaya bulanan!</p>

                  <div className="my-5 p-3.5 bg-zinc-950 rounded-xl border border-zinc-800/80">
                    <p className="text-xs text-zinc-400">GENTLEMAN UNLIMITED</p>
                    <p className="text-2xl font-black text-white mt-0.5">Rp 199.000 <span className="text-xs text-zinc-500 font-normal">/ bln</span></p>
                    <ul className="text-xs text-zinc-300 space-y-1.5 mt-3">
                      <li className="flex items-center gap-1.5">
                        <CheckIcon className="w-3.5 h-3.5 text-amber-500 shrink-0" /> Maks. 3x Cukur / Bulan
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckIcon className="w-3.5 h-3.5 text-amber-500 shrink-0" /> Free Hair Coloring 1x / 3 Bulan
                      </li>
                    </ul>
                  </div>
                </div>

                {userProfile.membership && userProfile.membership.includes('Unlimited') ? (
                  <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl p-2.5 text-center text-xs font-bold flex items-center justify-center gap-1.5">
                    <CheckCircleIcon className="w-4 h-4" /> Langganan VIP Gold Anda Aktif
                  </div>
                ) : (
                  <button
                    onClick={handleSubscribeVIP}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 hover:text-white text-zinc-300 font-bold py-2.5 rounded-xl transition duration-300 text-sm"
                  >
                    Aktifkan VIP Sekarang
                  </button>
                )}
              </div>
            </div>

            {/* Quick Actions & Upcoming Booking */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Jadwal Booking */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-amber-500" /> Jadwal Booking Anda
                </h4>

                {myBookings.filter(b => b.status === 'Mendatang').length > 0 ? (
                  myBookings.filter(b => b.status === 'Mendatang').map(book => (
                    <div key={book.id} className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 flex justify-between items-center">
                      <div>
                        <span className="text-[10px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full uppercase">
                          {book.status}
                        </span>
                        <h5 className="text-base font-bold text-white mt-1.5">{book.service}</h5>
                        <p className="text-xs text-zinc-400 mt-0.5">Barber: <span className="text-zinc-200 font-medium">{book.barber}</span></p>

                        <div className="flex gap-4 mt-3 text-xs text-zinc-400">
                          <span className="flex items-center gap-1">
                            <CalendarIcon className="w-3.5 h-3.5 text-amber-500" /> {book.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <ClockIcon className="w-3.5 h-3.5 text-amber-500" /> {book.time} WIB
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <button
                          onClick={async () => {
                            if (useFirebase && db) {
                              try {
                                const bRef = doc(db, 'artifacts', cleanAppId, 'public', 'data', 'bookings', book.id);
                                await updateDoc(bRef, { status: 'Dibatalkan' });
                              } catch (err) {
                                console.error(err);
                              }
                            } else {
                              setBookings(bookings.map(b => b.id === book.id ? { ...b, status: 'Dibatalkan' } : b));
                            }
                            triggerModal('Pemesanan Dibatalkan', 'Pemesanan Anda telah dibatalkan dari jadwal.');
                          }}
                          className="text-xs text-zinc-500 hover:text-red-400 font-medium transition py-1 px-2.5 hover:bg-zinc-900 rounded"
                        >
                          Batalkan
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6 bg-zinc-950 rounded-xl border border-dashed border-zinc-800">
                    <AlertCircleIcon className="w-8 h-8 text-zinc-600 mx-auto mb-2" />
                    <p className="text-sm text-zinc-500">Tidak ada jadwal booking aktif.</p>
                    <button
                      onClick={() => { setActiveTab('book'); setBookingStep(1); }}
                      className="text-amber-500 hover:underline text-xs font-bold mt-1.5"
                    >
                      Pesan Sekarang
                    </button>
                  </div>
                )}

                {/* Feedback Button */}
                <div className="mt-4 p-4 bg-amber-500/5 rounded-xl border border-amber-500/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MessageSquareIcon className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-zinc-200">Beri Feedback Cukuran Terakhir</p>
                      <p className="text-[10px] text-zinc-400">Dapatkan +10 poin untuk review Anda!</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowFeedbackModal(true)}
                    className="bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-extrabold px-3 py-2 rounded-lg transition"
                  >
                    Beri Ulasan
                  </button>
                </div>
              </div>

              {/* Personal Styling History Quick Preview */}
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <UserIcon className="w-5 h-5 text-amber-500" /> Profil & Detail Cukuran Terakhir
                  </h4>
                  <p className="text-xs text-zinc-400 mb-4">Gaya rambut kustom Anda terekam otomatis demi hasil presisi setiap kunjungan.</p>

                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4">
                    {userProfile.hairHistory && userProfile.hairHistory.length > 0 ? (
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-zinc-300">Cukuran Terakhir ({userProfile.hairHistory[0]?.date})</span>
                          <span className="text-[10px] bg-zinc-800 text-amber-500 px-2 py-0.5 rounded font-bold">{userProfile.hairHistory[0]?.barber}</span>
                        </div>
                        <p className="text-sm text-zinc-300 italic">
                          "{userProfile.hairHistory[0]?.notes}"
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-zinc-500 italic">Belum ada catatan formula rambut.</p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('profile')}
                  className="w-full mt-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white font-bold py-2 rounded-xl transition text-xs"
                >
                  Lihat Seluruh Riwayat Gaya Rambut
                </button>
              </div>

            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: BOOKING FLOW */}
        {/* ========================================================= */}
        {activeTab === 'book' && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl max-w-3xl mx-auto animate-fadeIn">

            {/* Header Booking */}
            <div className="mb-6 pb-4 border-b border-zinc-800 flex justify-between items-center">
              <div>
                <span className="text-xs text-amber-500 font-bold uppercase tracking-wider">LANGKAH {bookingStep} DARI 4</span>
                <h3 className="text-xl font-bold text-white mt-1">Pesan Kursi Premium Anda</h3>
              </div>
              {bookingStep > 1 && (
                <button
                  onClick={() => setBookingStep(bookingStep - 1)}
                  className="flex items-center gap-1 text-xs font-bold text-zinc-400 hover:text-white transition"
                >
                  <ChevronLeftIcon className="w-4 h-4" /> Kembali
                </button>
              )}
            </div>

            {/* Stepper Indicator */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2, 3, 4].map(step => (
                <div key={step} className="flex-1 flex items-center">
                  <div className={`h-1.5 w-full rounded-full transition-all duration-300 ${step <= bookingStep ? 'bg-amber-500' : 'bg-zinc-800'
                    }`}></div>
                </div>
              ))}
            </div>

            <form onSubmit={handleConfirmBooking}>

              {/* STEP 1: PILIH LAYANAN */}
              {bookingStep === 1 && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="text-base font-bold text-zinc-200 mb-2">Pilih Layanan Grooming Terbaik:</h4>

                  {useLoyaltyReward && (
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-400 flex items-center gap-2 mb-4">
                      <GiftIcon className="w-5 h-5" />
                      <span><strong>Promo Diterapkan:</strong> Menukarkan reward <strong>{useLoyaltyReward.name}</strong></span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-3">
                    {SERVICES.map(service => (
                      <div
                        key={service.id}
                        onClick={() => {
                          setSelectedService(service);
                          setBookingStep(2);
                        }}
                        className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex justify-between items-center hover:scale-[1.01] ${selectedService?.id === service.id
                          ? 'bg-amber-500/10 border-amber-500 shadow-md'
                          : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                          }`}
                      >
                        <div className="max-w-[75%]">
                          <div className="flex items-center gap-2">
                            <h5 className="font-bold text-white">{service.name}</h5>
                            <span className="text-[10px] bg-zinc-800 text-amber-400 px-2 py-0.5 rounded-full font-bold flex items-center gap-0.5">
                              +{service.points} Poin
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400 mt-1">{service.desc}</p>
                          <div className="flex gap-4 mt-2 text-xs text-zinc-400">
                            <span className="flex items-center gap-1"><ClockIcon className="w-3.5 h-3.5" /> {service.duration}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-black text-white">
                            {useLoyaltyReward?.id === 'r2' && service.id === 's1'
                              ? `Rp ${service.price / 2}`
                              : useLoyaltyReward?.id === 'r1' && service.id === 's2'
                                ? 'GRATIS'
                                : `Rp ${(service.price).toLocaleString('id-ID')}`
                            }
                          </p>
                          {useLoyaltyReward?.id === 'r2' && service.id === 's1' && (
                            <span className="text-[10px] text-zinc-500 line-through">Rp {service.price.toLocaleString('id-ID')}</span>
                          )}
                          <span className="text-xs text-amber-500 hover:underline mt-1 block font-bold">Pilih & Lanjut →</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: PILIH BARBER */}
              {bookingStep === 2 && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="text-base font-bold text-zinc-200 mb-2">Pilih Barber Spesialis Anda:</h4>

                  {/* Rekomendasi Barber */}
                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-4 mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">👨‍🦱</div>
                      <div>
                        <span className="text-[10px] font-extrabold bg-amber-500/15 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full">REKOMENDASI</span>
                        <h5 className="text-sm font-bold text-white mt-1">Rian Wijaya</h5>
                        <p className="text-xs text-zinc-400">Sangat memahami formula potongan andalan Anda.</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBarber(BARBERS[0]);
                        setBookingStep(3);
                      }}
                      className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-xs px-3.5 py-2 rounded-lg transition"
                    >
                      Pilih Rian
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {BARBERS.map(barber => (
                      <div
                        key={barber.id}
                        onClick={() => {
                          setSelectedBarber(barber);
                          setBookingStep(3);
                        }}
                        className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex flex-col justify-between hover:border-zinc-700 ${selectedBarber?.id === barber.id
                          ? 'bg-amber-500/10 border-amber-500 shadow-md'
                          : 'bg-zinc-950 border-zinc-800'
                          }`}
                      >
                        <div>
                          <div className="flex justify-between items-start">
                            <span className="text-3xl">{barber.photo}</span>
                            <div className="flex items-center gap-0.5 text-amber-400 text-xs font-bold">
                              <StarIcon className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {barber.rating}
                            </div>
                          </div>

                          <h5 className="font-bold text-white mt-3 text-sm">{barber.name}</h5>
                          <p className="text-xs text-amber-500 font-medium">{barber.role}</p>
                        </div>

                        <div className="mt-4 pt-3 border-t border-zinc-800/80 text-right">
                          <span className="text-xs text-amber-500 hover:underline font-bold">Pilih Barber</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: PILIH TANGGAL & WAKTU */}
              {bookingStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div>
                    <label className="block text-sm font-bold text-zinc-300 mb-2">Pilih Tanggal Kedatangan:</label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-zinc-300 mb-2">Pilih Jam Cukur:</label>
                    <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                      {TIME_SLOTS.map(time => (
                        <div
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`p-2.5 rounded-lg border text-center font-bold text-sm cursor-pointer transition-all duration-300 ${selectedTime === time
                            ? 'bg-amber-500 border-amber-500 text-zinc-950 shadow-md'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                            }`}
                        >
                          {time}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-800 text-right">
                    <button
                      type="button"
                      disabled={!selectedDate || !selectedTime}
                      onClick={() => setBookingStep(4)}
                      className="bg-amber-500 hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 font-extrabold px-6 py-3 rounded-xl transition duration-300 text-sm"
                    >
                      Lanjut ke Konfirmasi
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: KONFIRMASI */}
              {bookingStep === 4 && (
                <div className="space-y-6 animate-fadeIn">

                  <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-5 space-y-4">
                    <h4 className="text-sm font-bold text-amber-500 tracking-wider uppercase border-b border-zinc-800 pb-2">Ringkasan Pemesanan Grooming</h4>

                    <div className="grid grid-cols-2 gap-y-3 text-sm">
                      <span className="text-zinc-400">Layanan:</span>
                      <span className="font-bold text-white text-right">{selectedService?.name}</span>

                      <span className="text-zinc-400">Barber:</span>
                      <span className="font-bold text-white text-right">{selectedBarber?.name}</span>

                      <span className="text-zinc-400">Waktu:</span>
                      <span className="font-bold text-amber-400 text-right">{selectedDate} pukul {selectedTime} WIB</span>
                    </div>

                    <div className="border-t border-zinc-800 pt-4 flex justify-between items-center">
                      <span className="text-base font-bold text-white">Total Pembayaran:</span>
                      <div>
                        {useLoyaltyReward?.id === 'r1' ? (
                          <span className="text-lg font-black text-amber-500">GRATIS</span>
                        ) : useLoyaltyReward?.id === 'r2' && selectedService?.id === 's1' ? (
                          <span className="text-lg font-black text-white">Rp {(selectedService?.price / 2).toLocaleString('id-ID')}</span>
                        ) : (
                          <span className="text-lg font-black text-white">Rp {selectedService?.price.toLocaleString('id-ID')}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 justify-end pt-4 border-t border-zinc-800">
                    <button
                      type="button"
                      onClick={() => setBookingStep(3)}
                      className="px-5 py-3 rounded-xl border border-zinc-800 text-zinc-300 hover:bg-zinc-800 text-sm font-bold"
                    >
                      Ubah Waktu
                    </button>
                    <button
                      type="submit"
                      className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold px-8 py-3 rounded-xl transition duration-300 text-sm shadow-lg"
                    >
                      Konfirmasi Booking
                    </button>
                  </div>
                </div>
              )}

            </form>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: LOYALTY & REWARDS */}
        {/* ========================================================= */}
        {activeTab === 'loyalty' && (
          <div className="space-y-6 animate-fadeIn">

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg relative overflow-hidden">
              <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 opacity-10">
                <AwardIcon className="w-56 h-56 text-amber-500" />
              </div>
              <div className="max-w-xl">
                <span className="text-xs text-amber-500 font-extrabold uppercase tracking-widest">LOYALTY PLATFORM</span>
                <h3 className="text-2xl font-black text-white mt-1">Dapatkan Keuntungan Lebih Dengan Setiap Cukuran</h3>
                <div className="mt-5 p-3.5 bg-zinc-950 rounded-xl border border-zinc-800/80 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-400">Poin Anda saat ini:</p>
                    <p className="text-xl font-bold text-white">{userProfile.points} Poin</p>
                  </div>
                </div>
              </div>
            </div>

            <h4 className="text-lg font-bold text-white mb-4">Penawaran & Reward Tersedia:</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REWARDS.map(reward => {
                const canClaim = userProfile.points >= reward.pointsRequired;
                return (
                  <div
                    key={reward.id}
                    className={`bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-col justify-between shadow-md relative ${canClaim ? 'border-amber-500/30 shadow-amber-500/5' : 'opacity-80'
                      }`}
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-4xl">{reward.icon}</span>
                        <span className="text-xs font-extrabold bg-zinc-950 text-amber-400 border border-zinc-800 px-2.5 py-1 rounded-full">
                          {reward.pointsRequired} Poin
                        </span>
                      </div>

                      <h5 className="font-extrabold text-white text-base mt-4">{reward.name}</h5>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-800/50">
                      {canClaim ? (
                        <button
                          onClick={() => handleRedeemReward(reward)}
                          className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold py-2 rounded-xl transition text-xs"
                        >
                          Tukarkan & Pakai Sekarang
                        </button>
                      ) : (
                        <div className="w-full bg-zinc-950 text-zinc-500 font-semibold py-2 rounded-xl text-center text-xs">
                          Butuh {reward.pointsRequired - userProfile.points} Poin Lagi
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: PROFILE & HAIR HISTORY */}
        {/* ========================================================= */}
        {activeTab === 'profile' && (
          <div className="space-y-6 animate-fadeIn">

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg flex flex-col md:flex-row gap-6 items-center">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-zinc-950 text-3xl font-black shadow-lg">
                {userProfile.name ? userProfile.name.slice(0, 2).toUpperCase() : 'GC'}
              </div>
              <div className="flex-1 text-center md:text-left space-y-1">
                <h3 className="text-xl font-bold text-white">{userProfile.name}</h3>
                <p className="text-sm text-amber-500 font-semibold flex items-center justify-center md:justify-start gap-1">
                  <ShieldCheckIcon className="w-4 h-4 text-amber-500" /> {userProfile.membership} Member
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-zinc-400 mt-2">
                  <span>No. HP: <strong className="text-zinc-200">{userProfile.phone}</strong></span>
                  <span>Kunjungan Terakhir: <strong className="text-zinc-200">{userProfile.lastVisit}</strong></span>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg">
              <div className="mb-4">
                <h4 className="text-lg font-bold text-white flex items-center gap-2">
                  <ScissorsIcon className="w-5 h-5 text-amber-500" /> Histori Potong Rambut & Catatan Barber
                </h4>
              </div>

              <div className="space-y-4">
                {userProfile.hairHistory && userProfile.hairHistory.length > 0 ? (
                  userProfile.hairHistory.map((history, idx) => (
                    <div key={idx} className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-5 relative overflow-hidden">
                      <div className="absolute right-0 top-0 bg-zinc-900 px-3.5 py-1 text-xs font-bold text-zinc-400 rounded-bl-lg border-l border-b border-zinc-800">
                        {history.date}
                      </div>
                      <div className="flex gap-2 items-center text-xs text-amber-500 font-bold mb-2">
                        <span>{history.service}</span>
                        <span>•</span>
                        <span>Barber: {history.barber}</span>
                      </div>
                      <p className="text-sm text-zinc-300 leading-relaxed italic pr-20">
                        "{history.notes}"
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-zinc-500 italic py-4 text-center">Belum ada riwayat formula pangkas rambut.</p>
                )}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 5: PANEL BARBER (Admin) */}
        {/* ========================================================= */}
        {activeTab === 'admin' && (
          <div className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-lg space-y-6 animate-fadeIn">

            <div className="border-b border-zinc-800 pb-4">
              <span className="text-xs font-bold text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded">SIMULASI PANEL BARBER</span>
              <h3 className="text-xl font-bold text-white mt-3">Tulis Formula Cukuran Pelanggan</h3>
            </div>

            <form onSubmit={handleAddAdminNote} className="space-y-4">

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase mb-1.5 flex items-center gap-1">
                  <UsersIcon className="w-4 h-4 text-amber-500" /> Pilih Pelanggan:
                </label>
                <select
                  value={selectedClientUid}
                  onChange={(e) => setSelectedClientUid(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500 text-sm"
                  required
                >
                  {allUserProfiles.map(u => (
                    <option key={u.uid} value={u.uid}>
                      {u.name} ({u.phone})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase mb-1.5">Barber:</label>
                  <select
                    value={adminBarberSelect}
                    onChange={(e) => setAdminBarberSelect(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500 text-sm"
                  >
                    {BARBERS.map(b => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase mb-1.5">Layanan:</label>
                  <select
                    value={adminServiceSelect}
                    onChange={(e) => setAdminServiceSelect(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white focus:outline-none focus:border-amber-500 text-sm"
                  >
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.name}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase mb-1.5">Formula Potongan:</label>
                <textarea
                  value={adminNoteInput}
                  onChange={(e) => setAdminNoteInput(e.target.value)}
                  placeholder="Contoh: Fade samping 2mm, poni bagian atas potong tipis tekstur bergelombang."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-3 text-white h-28 focus:outline-none focus:border-amber-500 text-sm"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-zinc-100 hover:bg-white text-zinc-950 font-bold py-3 rounded-xl transition text-sm flex items-center justify-center gap-2"
              >
                <CheckCircleIcon className="w-4 h-4" /> Simpan Formula Rambut
              </button>
            </form>

          </div>
        )}

      </main>

      {/* FEEDBACK MODAL */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-md w-full space-y-4">
            <div className="text-center">
              <span className="text-4xl">⭐</span>
              <h4 className="text-lg font-bold text-white mt-2">Beri Ulasan Cukuran Anda</h4>
            </div>

            <div className="flex justify-center gap-2 py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} type="button" onClick={() => setFeedbackRating(star)}>
                  <StarIcon className={`w-8 h-8 ${star <= feedbackRating ? 'fill-amber-400 text-amber-400' : 'text-zinc-600'}`} />
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => { setShowFeedbackModal(false); setFeedbackText(''); }}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold py-2.5 rounded-xl text-xs"
              >
                Batal
              </button>
              <button
                onClick={handleSendFeedback}
                className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold py-2.5 rounded-xl text-xs"
              >
                Kirim & Klaim 10 Poin
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC ALERT MODAL */}
      {modalMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 max-w-md w-full text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto border border-amber-500/20">
              <CheckCircleIcon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">{modalMessage.title}</h4>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{modalMessage.message}</p>
            </div>
            <button
              onClick={() => setModalMessage(null)}
              className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold py-3 rounded-xl text-sm"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-zinc-900/95 backdrop-blur-md border-t border-zinc-800 py-2.5 px-4 flex justify-around items-center">
        <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1 ${activeTab === 'home' ? 'text-amber-500' : 'text-zinc-500'}`}>
          <ClockIcon className="w-5 h-5" />
          <span className="text-[10px]">Beranda</span>
        </button>
        <button onClick={() => { setActiveTab('book'); setBookingStep(1); }} className={`flex flex-col items-center gap-1 ${activeTab === 'book' ? 'text-amber-500' : 'text-zinc-500'}`}>
          <ScissorsIcon className="w-5 h-5" />
          <span className="text-[10px]">Pesan</span>
        </button>
        <button onClick={() => setActiveTab('loyalty')} className={`flex flex-col items-center gap-1 ${activeTab === 'loyalty' ? 'text-amber-500' : 'text-zinc-500'}`}>
          <AwardIcon className="w-5 h-5" />
          <span className="text-[10px]">Loyalti</span>
        </button>
        <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1 ${activeTab === 'profile' ? 'text-amber-500' : 'text-zinc-500'}`}>
          <UserIcon className="w-5 h-5" />
          <span className="text-[10px]">Profil</span>
        </button>
        <button onClick={() => setActiveTab('admin')} className={`flex flex-col items-center gap-1 ${activeTab === 'admin' ? 'text-amber-500' : 'text-zinc-500'}`}>
          <span className="text-sm">🛠️</span>
          <span className="text-[10px]">Barber</span>
        </button>
      </nav>

    </div>
  );
}