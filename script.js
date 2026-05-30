document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-page');
    const dashboard = document.getElementById('dashboard-page');
    const form = loginForm.querySelector('form');

    // Saat Form Login di Submit
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah refresh halaman

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // LOGIKA VALIDASI (Kamu bisa ubah sesuai keinginan)
        // Contoh: Jika email adalah "admin@galaxy.com" dan password "password"
        if(email === "ruri@galaxy.com" && password === "12345") {
            
            // Jika login berhasil, sembunyikan login dan tampilkan dashboard
            loginForm.style.display = 'none';
            dashboard.style.display = 'block';
            
            // Animasi transition (可选)
            dashboard.style.opacity = 0;
            let op = 0.1;
            let timer = setInterval(function () {
                if (op >= 1){
                    clearInterval(timer);
                }
                dashboard.style.opacity = op;
                dashboard.style.filter = 'alpha(opacity='+ op * 100 + ")";
                op += 0.1;
            }, 30);

        } else {
            // Jika gagal
            alert('Email atau Password salah! (Coba: ruri@galaxy.com / 12345)');
        }
    });
});