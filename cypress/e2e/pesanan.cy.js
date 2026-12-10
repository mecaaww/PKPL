import data from '../fixtures/modul5.json';

// Status diubah langsung dari dropdown pada tabel di menu Pemesanan (Manajemen Pesanan).
describe('Status Pesanan (EP-007)', () => {
    it('EP-007-01 Status pesanan diubah dari menunggu pembayaran menjadi dikemas melalui daftar Pemesanan', () => {
        cy.masukSebagaiSuperadmin();
        cy.contains('a', 'Pemesanan').click();
        cy.location('pathname').should('eq', '/admin/pesanan');
        cy.contains('h1', 'Manajemen Pesanan').should('be.visible');

        cy.contains('tbody tr', data.pesanan.invoice).within(() => {
            cy.get('.dropdown-trigger').should('contain.text', 'Menunggu Pembayaran').click();
            cy.contains('button', 'Dikemas').click();
        });

        cy.get('#notification').should('be.visible').and('contain.text', `berhasil diubah menjadi ${data.pesanan.statusBaru}`);
        cy.contains('tbody tr', data.pesanan.invoice).find('.dropdown-trigger').should('contain.text', 'Dikemas');
        cy.screenshot('EP-007-01-status-dikemas', { capture: 'runner' });
    });
});
