import data from '../fixtures/modul5.json';

// Lupa sandi diuji pada akun SUPERADMIN.
describe('Lupa Sandi Superadmin (EP-003)', () => {
    // Setelah semua test di file ini selesai, sandi Superadmin dikembalikan ke sandi awal
    // (lewat fitur lupa sandi yang sama) agar spec lain tetap bisa login.
    after(() => {
        cy.aturUlangSandi(data.superadmin.email, data.superadmin.password);
    });

    it('EP-003-01 Superadmin lupa sandi: tautan reset dibuat dan sandi baru dapat dipakai login', () => {
        cy.aturUlangSandi(data.superadmin.email, data.reset.sandiBaru);

        // Login dengan sandi baru harus membuka dashboard Superadmin.
        cy.isiFormLogin(data.superadmin.email, data.reset.sandiBaru);
        cy.location('pathname').should('eq', '/admin');
        cy.contains('h1', 'Dashboard Utama').should('be.visible');
        cy.getCookie('token').should('exist');
        cy.screenshot('EP-003-01-reset-sandi-berhasil', { capture: 'runner' });
    });

    it('EP-003-03 Lupa sandi dengan email yang tidak terdaftar ditolak', () => {
        cy.visit('/forgot-password');
        cy.get('input[name="email"]').type(data.reset.emailAsing);
        cy.contains('button', 'Kirim Tautan Reset').click();
        cy.location('pathname').should('eq', '/forgot-password');
        cy.contains('Kami tidak dapat menemukan akun dengan email tersebut').should('be.visible');
        cy.contains('Tautan Terkirim!').should('not.exist');
        cy.screenshot('EP-003-03-email-tidak-terdaftar', { capture: 'runner' });
    });
});
