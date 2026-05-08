describe('Login MockBank', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('Deve realizar login com sucesso', () => {

    cy.fixture('users').then((data) => {

      cy.get('input[type="email"]')
        .should('be.visible')
        .type(data.validUser.email)

      cy.get('input[type="password"]')
        .type(data.validUser.password)

      cy.get('button')
        .click()

    })

  })

})
