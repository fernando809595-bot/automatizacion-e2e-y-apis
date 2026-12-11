describe('E2E - Flujo de compra SauceDemo', () => {
    it('Compra completa con 2 productos', () => {
      // 1. Autenticarse
      cy.visit('https://www.saucedemo.com/');
      cy.get('[data-test="username"]').type('standard_user');
      cy.get('[data-test="password"]').type('secret_sauce');
      cy.get('[data-test="login-button"]').click();
  
      // 2. Agregar dos productos al carrito
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
      cy.get('.shopping_cart_badge').should('contain', '2');
  
      // 3. Visualizar el carrito
      cy.get('.shopping_cart_link').click();
      cy.get('.cart_item').should('have.length', 2);
  
      // 4. Completar el formulario de compra
      cy.get('[data-test="checkout"]').click();
      cy.get('[data-test="firstName"]').type('Darwin');
      cy.get('[data-test="lastName"]').type('Viveros');
      cy.get('[data-test="postalCode"]').type('170101');
      cy.get('[data-test="continue"]').click();
  
      // 5. Finalizar
      cy.get('[data-test="finish"]').click();
      cy.get('.complete-header').should('contain', 'Thank you for your order!');
    });
  });