describe('Album Catalog - Basic Checks', () => {
  it('opens the homepage', () => {
    cy.visit('/');

    // make this test pass by adding the correct attribute data-cy into your page
    cy.get('[data-cy="title"]').should('be.visible');
    cy.get('[data-cy="title"]').should('contain.text', 'Spotify');
  });

  it('displays the site title in the header', () => {
    cy.visit('/');
    cy.get('header').within(() => {
      cy.get('[data-cy="title"]').should('contain.text', 'Spotify');
    });
  });

  it('shows at least one album card', () => {
    cy.visit('/');
    cy.get('.card').its('length').should('be.gte', 1);
  });

  it('album card has a title and price', () => {
    cy.visit('/');
    cy.get('.card').first().within(() => {
      cy.get('h2').should('be.visible').and('not.be.empty');
      cy.get('p').contains(/^ID:/).should('be.visible');
    });
  });

  it('has a visible search input on the top', () => {
    cy.visit('/');
    cy.get('input[type="text"]').should('be.visible');
  });
  
  // add at least 3 more tests here

  it('allows typing into the search input', () => {
    cy.visit('/');
    const searchTerm = 'Test Search';
    cy.get('input[type="text"]').type(searchTerm).should('have.value', searchTerm);
  });

  it('search input is empty by default', () => {
    cy.visit('/');
    cy.get('input[type="text"]').should('have.value', '');
  });

  it('navigates to album detail page when clicking Detail button', () => {
    cy.visit('/');
    cy.get('.card').first().within(() => {
      cy.get('a').contains('Detail').click();
    });
    cy.url().should('include', '/album/');
  });
});
