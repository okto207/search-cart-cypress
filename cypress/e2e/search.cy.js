import searchPage from '../page_objects/SearchPage';

describe('Orang 1: Pencarian Produk Sociolla', () => {

  // ==========================================
  // 2. MODUL FITUR PENCARIAN PRODUK
  // ==========================================
  context('Fitur Pencarian Produk', () => {
    it('Harus menampilkan daftar produk yang sesuai saat mencari "skin1004 sunscreen"', () => {
      searchPage.visit();

      // Melakukan pencarian spesifik produk Skin1004 Sunscreen
      searchPage.searchProduct('skin1004 sunscreen');

      // Assertion: Memastikan URL memuat keyword dan kartu produk muncul
      cy.url({ timeout: 15000 }).should('include', 'skin1004');
      searchPage.getProductCard().should('have.length.greaterThan', 0);
    });
  });

});