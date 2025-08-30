// --- GANTI DENGAN KONFIGURASI FIREBASE ANDA ---
const firebaseConfig = {
    apiKey: "AIzaSyDJMOXeimUmCfS4XxlTq94xvuuD9gKHE84",
    authDomain: "smartgrowtech-4ee14.firebaseapp.com",
    databaseURL: "https://smartgrowtech-4ee14-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "smartgrowtech-4ee14",
    storageBucket: "smartgrowtech-4ee14.firebasestorage.app",
    messagingSenderId: "389316443369",
    appId: "1:389316443369:web:fba59846c02a4c5fb38478"
};
// --------------------------------------------------

// Inisialisasi Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

// Referensi ke path di database
const monitoringRef = database.ref('monitoring');
const kontrolRef = database.ref('kontrol');

// --- MONITORING: Mendengarkan data sensor dari ESP32 ---
monitoringRef.on('value', (snapshot) => {
    const data = snapshot.val();
    if (data) {
        document.getElementById('suhu').innerText = data.suhu.toFixed(1);
        document.getElementById('kelembabanUdara').innerText = data.kelembabanUdara.toFixed(1);
        document.getElementById('kelembabanTanah').innerText = data.kelembabanTanah;
    }
});

// --- KONTROL: Mengirim perintah ke ESP32 ---
const relay1_toggle = document.getElementById('relay1');
const relay2_toggle = document.getElementById('relay2');
const relayPupuk_toggle = document.getElementById('relayPupuk');

// Fungsi untuk mengirim status ke Firebase
function setRelayState(relayName, state) {
    kontrolRef.child(relayName).set(state ? 1 : 0);
}

// Tambahkan event listener untuk setiap toggle
relay1_toggle.addEventListener('change', (e) => setRelayState('relay1', e.target.checked));
relay2_toggle.addEventListener('change', (e) => setRelayState('relay2', e.target.checked));
relayPupuk_toggle.addEventListener('change', (e) => setRelayState('relayPupuk', e.target.checked));


// --- Sinkronisasi Awal: Menyesuaikan tampilan tombol dengan data di Firebase ---
kontrolRef.once('value', (snapshot) => {
    const data = snapshot.val();
    if (data) {
        relay1_toggle.checked = (data.relay1 === 1);
        relay2_toggle.checked = (data.relay2 === 1);
        relayPupuk_toggle.checked = (data.relayPupuk === 1);
    }
});