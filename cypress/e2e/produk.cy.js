import data from '../fixtures/modul5.json';

const formatRupiah = (nilai) => `Rp${new Intl.NumberFormat('id-ID').format(nilai)}`;

describe('Daftar Produk (EP-006)', () => {
    it('EP-006-02 Daftar produk menampilkan nama, harga, dan stok', () => {
        cy.masukSebagaiSuperadmin();
        cy.visit('/admin/obat');
        cy.contains('h1', 'Produk').should('be.visible');
        cy.contains('tbody tr', data.produk.nama).should('be.visible').within(() => {
            cy.contains('td', formatRupiah(data.produk.harga)).should('be.visible');
            cy.contains('td', new RegExp(`^\\s*${data.produk.stok}\\s*$`)).should('be.visible');
        });
        cy.screenshot('EP-006-02-daftar-produk', { capture: 'runner' });
    });
});
