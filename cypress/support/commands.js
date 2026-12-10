import data from '../fixtures/modul5.json';

// Mengisi dan mengirim formulir login dengan email dan sandi tertentu.
Cypress.Commands.add('isiFormLogin', (email, sandi) => {
    cy.visit('/login');
    cy.get('input[name="email"]').type(email);
    cy.get('input[name="password"]').type(sandi, { log: false });
    cy.get('form[action$="/login"] button[type="submit"]').click();
});

// Login melalui formulir sungguhan sebagai Superadmin uji, lalu memastikan dashboard terbuka.
Cypress.Commands.add('masukSebagaiSuperadmin', () => {
    cy.isiFormLogin(data.superadmin.email, data.superadmin.password);
    cy.location('pathname').should('eq', '/admin');
    cy.contains('h1', 'Dashboard Utama').should('be.visible');
});

// Alur lupa sandi lengkap: minta tautan reset, buka tautannya, isi sandi baru, kembali ke login.
Cypress.Commands.add('aturUlangSandi', (email, sandiBaru) => {
    cy.visit('/forgot-password');
    cy.get('input[name="email"]').type(email);
    cy.contains('button', 'Kirim Tautan Reset').click();
    cy.contains('Tautan untuk mengatur ulang kata sandi telah dikirim').should('be.visible');
    cy.contains('a', 'Klik di sini untuk langsung atur ulang sandi').click();

    cy.location('pathname').should('contain', '/reset-password/');
    cy.get('input[name="password"]').type(sandiBaru, { log: false });
    cy.get('input[name="password_confirmation"]').type(sandiBaru, { log: false });
    cy.get('form[action$="/reset-password"] button[type="submit"]').click();
    cy.location('pathname').should('eq', '/login');
    cy.get('#notification').should('be.visible').and('contain.text', 'Kata sandi berhasil diperbarui');
});

// Dari dashboard Superadmin: buka menu Kelola Akun, lalu form Tambah Admin / Tambah User.
// peran: 'admin' atau 'pelanggan'.
Cypress.Commands.add('bukaFormTambahAkun', (peran) => {
    const judul = peran === 'pelanggan' ? 'Tambah User' : 'Tambah Admin';
    cy.contains('a', 'Kelola Akun').click();
    cy.location('pathname').should('eq', '/admin/users');
    if (peran === 'pelanggan') {
        cy.contains('a', 'User / Pelanggan').click();
    }
    cy.contains('a', judul).click();
    cy.contains('h1', judul).should('be.visible');
});

// Mengisi form akun (nama, email, sandi, konfirmasi sandi) lalu menekan tombol Simpan.
Cypress.Commands.add('isiFormAkun', (nama, email, sandi) => {
    cy.get('#username').type(nama);
    cy.get('#email').type(email);
    cy.get('#password').type(sandi, { log: false });
    cy.get('#password_confirmation').type(sandi, { log: false });
    cy.get('form[action$="/admin/users"]').contains('button', 'Simpan').click();
});
