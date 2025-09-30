/// <reference types = "cypress" />

describe ('Elaborar cenários de teste', () => {
    beforeEach(() => {
      cy.visit('https://www.saucedemo.com/')
    })

    it('Login com credenciais válidas', () => {
      cy.get('[data-test="username"]').type('standard_user')
      cy.get('[data-test="password"]').type('secret_sauce')
      cy.get('[data-test="login-button"]').click()
    })

    it('Login com senha inválida', () => {
      cy.get('[data-test="username"]').type('standard_user')
      cy.get('[data-test="password"]').type('invalida')
      cy.get('[data-test="login-button"]').click()
      cy.get('.error-message-container').should('contain', 'Epic sadface: Username and password do not match any user in this service')
    })

    it('Login com usuário inválido.', () => {
      cy.get('[data-test="username"]').type('invalido')
      cy.get('[data-test="password"]').type('secret_sauce')
      cy.get('[data-test="login-button"]').click()
      cy.get('.error-message-container').should('contain', 'Epic sadface: Username and password do not match any user in this service')
    })

    it('Tentativa de login sem preencher campos obrigatórios', () => {
      cy.get('[data-test="login-button"]').click()
      cy.get('.error-message-container').should('contain', 'Epic sadface: Username is required')
    })

    it('Tentativa de login sem preencher campo usuário', () => {
      cy.get('[data-test="login-button"]').click()
      cy.get('[data-test="password"]').type('secret_sauce')
      cy.get('.error-message-container').should('contain', 'Epic sadface: Username is required')
    })

    it('Tentativa de login sem preencher campo senha', () => {
      cy.get('[data-test="username"]').type('standard_user')
      cy.get('[data-test="login-button"]').click()
      cy.get('.error-message-container').should('contain', 'Epic sadface: Password is required')
    })

})