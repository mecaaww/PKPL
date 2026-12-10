import data from '../fixtures/modul5.json';

describe('Login (EP-001)', () => {
    it('EP-001-01 Login Superadmin valid menampilkan dashboard', () => {
        cy.masukSebagaiSuperadmin();
        cy.screenshot('EP-001-01-dashboard', { capture: 'runner' });
    });

    it('EP-001-04 Sandi salah ditolak dan pengguna tetap di login', () => {
        cy.isiFormLogin(data.superadmin.email, data.sandiSalah);
        cy.location('pathname').should('eq', '/login');
        cy.get('#notification').should('be.visible').and('contain.text', 'Email atau password salah');
        cy.getCookie('token').should('be.null');
        cy.screenshot('EP-001-04-sandi-salah', { capture: 'runner' });
    });
});
