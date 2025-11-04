describe("Zochova page", () => {
    it("opens the Zochova page", () => {
        cy.visit("https://zochova.sk");
        cy.get('[id = "hamburger"]').click();
        cy.contains('Kontakt').click()
        cy.get('.col-sm-6').should('contain.text','Ing. Marián Beniak')
    
    })
    it("opens psycholog",()=>{
        cy.visit("https://zochova.sk");
        cy.get('[id = "hamburger"]').click();
        cy.contains('Naša škola ').click()
        cy.contains('Školský psychológ').click()
    })
})