describe('Album Catalog - Interactions', () => {
    it('looks for songs when searching via search bar', () => {
        cy.visit('/');
        const searchTerm = 'Rock';
        cy.get('input[type="text"]').type(searchTerm);
        cy.get('a').contains('Search').click();
        cy.url().should('include', '/search?q=' + encodeURIComponent(searchTerm));
    });

    it('navigates to the first album detail', () => {
        cy.visit('/');
        cy.get('.card').first().within(() => {
            cy.get('a').contains('Detail').click();
        });
        cy.url().should('include', '/album/');
    });

    it('navigates to home page after clicking on Spotify logo', () => {
        cy.visit('/album/1');
        cy.get('[data-cy="logo"]').click();
        cy.url().should('eq', Cypress.config().baseUrl + '/');
    });

    // add at least 3 more tests here
    
    it('card album has a author name and release date', () => {
        cy.visit('/');
        cy.get('.card').first().within(() => {
            cy.get('p').contains("Author").should('be.visible').and('not.be.empty');
            cy.get('p').contains("Release Date").should('be.visible').and('not.be.empty');
        });
    });
  
    it('has a visible search input on the top', () => {
        cy.visit('/');
        cy.get('input[type="text"]').should('be.visible');
    });
    
    it('shows at least one album card', () => {
        cy.visit('/');
        cy.get('.card').its('length').should('be.gte', 1);
    });

    it("non existing album", () => {
        cy.visit('/album/000');   
        cy.get('[data-cy="AlbumDoenstExists"]').should('contain.text', 'Album not found');
    });
});
