/// <reference types="cypress"/>

describe('Funcionalidade: cadastro no hub de leitura', () => {
    
    beforeEach(() => {
        cy.visit('http://localhost:3000/register.html') 
    });

    it('Deve fazer cadastro com sucesso', () => {
        let email = `teste${Date.now()}@teste.com`
        cy.get('#name').type('Danielle Senna')
        cy.get('#email').type(email)
        cy.get('#phone').type('21965472736')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()

    });

    });
