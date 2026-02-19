/// <reference types="cypress"/>

describe('Funcionalidade: Login no Hub de Leitura', () => {

    beforeEach(() => {
        cy.visit('http://localhost:3000/login.html')
    });

    it('Deve realizar login com sucesso - Cenário Positivo', () => {
        cy.get('#email').type('senna@teste.com')
        cy.get('#password').type('Senna.123')
        cy.get('#login-btn').click()
        cy.url().should('include', '/dashboard.html')
        cy.contains('Olá, Danielle Senna!').should('be.visible')
    });

    it('Deve exibir mensagem de erro com dados inválidos - Cenário Negativo', () => {
        cy.get('#email').type('usuario_errado@teste.com')
        cy.get('#password').type('senha_incorreta')
        cy.get('#login-btn').click()
        cy.contains('Email ou senha incorretos.').should('be.visible')
    });

});