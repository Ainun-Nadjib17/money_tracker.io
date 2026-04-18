// ================= INIT =================
const { createClient } = supabase;
const db = createClient(
    "https://iiubaxgnnpcpunykscsi.supabase.co",
    "sb_publishable_XNzdhZUTx59LtGOAH3wKzA_CFbPcxfo"
);

// ================= SESSION CHECK =================
(async () => {
    const { data: { session } } = await db.auth.getSession();
    if (session) {
        window.location.href = 'dashboard.html';
    }
})();

// ================= HELPER =================
function setMsg(text, isSuccess = false) {
    const el = document.getElementById('msg');
    el.textContent = text;
    el.className = isSuccess ? 'success' : '';
}

// ================= LOGIN =================
async function login() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    if (!email || !password) return setMsg('Email dan password wajib diisi.');

    setMsg('Memproses...');
    const { data, error } = await db.auth.signInWithPassword({ email, password });

    if (error) {
        setMsg('Login gagal: ' + error.message);
        return;
    }

    window.location.href = 'dashboard.html';
}

// ================= REGISTER =================
async function register() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!email || !password) return setMsg('Email dan password wajib diisi.');
    if (password.length < 6) return setMsg('Password minimal 6 karakter.');

    setMsg('Mendaftarkan...');
    const { error } = await db.auth.signUp({ email, password });

    if (error) {
        setMsg('Register gagal: ' + error.message);
        return;
    }

    setMsg('Register berhasil! Cek email untuk verifikasi.', true);
}