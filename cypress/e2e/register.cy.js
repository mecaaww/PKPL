import data from '../fixtures/modul5.json';

// Akun baru (Admin atau User/Pelanggan) dibuat oleh Superadmin melalui menu Kelola Akun.
describe('Registrasi Akun oleh Superadmin (EP-002)', () => {
    beforeEach(() => {
        cy.masukSebagaiSuperadmin();
    });

    it('EP-002-01A Superadmin membuat akun Admin baru dengan data valid', () => {
        const akun = data.registrasi.admin;
        cy.bukaFormTambahAkun('admin');
        cy.isiFormAkun(akun.nama, akun.email, data.registrasi.sandi);

        cy.location('pathname').should('eq', '/admin/users');
        cy.location('search').should('contain', 'role=admin');
        cy.get('#notification').should('be.visible').and('contain.text', 'Akun admin berhasil dibuat.');
        cy.contains('tbody tr', akun.email).should('be.visible').and('contain.text', akun.nama);
        cy.screenshot('EP-002-01A-akun-admin-dibuat', { capture: 'runner' });
    });

    it('EP-002-01B Superadmin membuat akun User/Pelanggan baru dengan data valid', () => {
        const akun = data.registrasi.pelanggan;
        cy.bukaFormTambahAkun('pelanggan');
        cy.isiFormAkun(akun.nama, akun.email, data.registrasi.sandi);

        cy.location('pathname').should('eq', '/admin/users');
        cy.location('search').should('contain', 'role=pelanggan');
        cy.get('#notification').should('be.visible').and('contain.text', 'Akun pelanggan berhasil dibuat.');
        cy.contains('tbody tr', akun.email).should('be.visible').and('contain.text', akun.nama);
        cy.screenshot('EP-002-01B-akun-pelanggan-dibuat', { capture: 'runner' });
    });

    it('EP-002-05 Membuat akun dengan email yang sudah terdaftar ditolak', () => {
        cy.bukaFormTambahAkun('admin');
        cy.isiFormAkun(data.registrasi.admin.nama, data.superadmin.email, data.registrasi.sandi);

        cy.location('pathname').should('eq', '/admin/users/create');
        cy.contains('Email sudah digunakan.').should('be.visible');
        cy.screenshot('EP-002-05-email-sudah-terdaftar', { capture: 'runner' });
    });

    it('EP-002-07 Membuat akun dengan sandi kurang dari 8 karakter ditolak', () => {
        cy.bukaFormTambahAkun('admin');
        cy.isiFormAkun(data.registrasi.admin.nama, data.registrasi.emailPendek, data.registrasi.sandiPendek);

        cy.location('pathname').should('eq', '/admin/users/create');
        cy.contains('Kata sandi minimal 8 karakter.').should('be.visible');
        // Akun tidak boleh ikut tersimpan.
        cy.visit('/admin/users?role=admin');
        cy.contains(data.registrasi.emailPendek).should('not.exist');
        cy.screenshot('EP-002-07-sandi-pendek', { capture: 'runner' });
    });
});
