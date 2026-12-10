import data from '../fixtures/modul5.json';

const formatRupiah = (nilai) => `Rp${new Intl.NumberFormat('id-ID').format(nilai)}`;

describe('Pengaturan Superadmin (EP-004, EP-005)', () => {
    it('EP-004-01 Target omzet valid tersimpan setelah muat ulang', () => {
        cy.masukSebagaiSuperadmin();
        cy.visit('/admin/settings');

        // Form target dibatasi agar tombol pengumuman tidak ikut terpilih.
        const formTarget = 'form[action$="/admin/settings/target"]';
        cy.get(formTarget).should('contain.text', formatRupiah(data.targetAwal));
        cy.get(formTarget).find('#target').clear().type(String(data.targetBaru));
        cy.get(formTarget).contains('button', 'Simpan Target Omzet').click();
        cy.get('#notification').should('be.visible').and('contain.text', 'Target omzet berhasil disimpan.');
        cy.reload();
        cy.get(formTarget).should('contain.text', formatRupiah(data.targetBaru));
        cy.get('#target').should('have.value', String(data.targetBaru));
        cy.screenshot('EP-004-01-target-tersimpan', { capture: 'runner' });
    });

    it('EP-005-01 Pengumuman valid tersimpan dan tampil di dashboard', () => {
        cy.masukSebagaiSuperadmin();
        cy.visit('/admin/settings');
        cy.get('#konten').should('have.value', data.pengumumanAwal);
        cy.get('#konten').clear().type(data.pengumumanBaru);
        cy.contains('button', 'Simpan Pengumuman').click();
        cy.get('#notification').should('be.visible').and('contain.text', 'Pengumuman berhasil disimpan.');
        cy.reload();
        cy.get('#konten').should('have.value', data.pengumumanBaru);
        cy.visit('/admin');
        cy.contains(data.pengumumanBaru).should('be.visible');
        cy.screenshot('EP-005-01-pengumuman-dashboard', { capture: 'runner' });
    });
});
