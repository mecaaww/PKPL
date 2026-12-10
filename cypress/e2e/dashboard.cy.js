import data from '../fixtures/modul5.json';

// Mengambil nilai pada kartu ringkasan dashboard (label di <p>, nilai di <p> berikutnya).
function nilaiKartu(label) {
    return cy.contains('p', new RegExp(`^\\s*${label}\\s*$`)).next('p');
}

describe('Dashboard Superadmin (EP-008)', () => {
    it('EP-008-01 Dashboard menampilkan ringkasan kategori UJI untuk periode minggu ini', () => {
        cy.masukSebagaiSuperadmin();
        cy.contains('a', new RegExp(`^\\s*${data.dashboard.kategori}\\s*$`)).click();
        cy.location('search').should('contain', `kategori=${data.dashboard.kategori}`);
        nilaiKartu('Pesanan').should(($p) => expect($p.text().trim()).to.eq(data.dashboard.pesananKategori));
        nilaiKartu('Pendapatan').should(($p) => expect($p.text().trim()).to.eq(data.dashboard.pendapatanKategori));
        cy.screenshot('EP-008-01-dashboard-kategori-uji', { capture: 'runner' });
    });

    it('EP-008-02 Dashboard menampilkan ringkasan semua kategori untuk periode minggu ini', () => {
        cy.masukSebagaiSuperadmin();
        cy.visit('/admin?period=week');
        nilaiKartu('Pesanan').should(($p) => expect($p.text().trim()).to.eq(data.dashboard.pesananSemua));
        nilaiKartu('Pendapatan').should(($p) => expect($p.text().trim()).to.eq(data.dashboard.pendapatanSemua));
        cy.screenshot('EP-008-02-dashboard-semua-kategori', { capture: 'runner' });
    });
});
