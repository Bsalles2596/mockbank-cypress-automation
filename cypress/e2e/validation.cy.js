describe('Validação de Login', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('Não deve permitir login inválido', () => {

    cy.fixture('users').then((data) => {

      cy.get('input[type="email"]')
        .type(data.invalidUser.email)

      cy.get('input[type="password"]')
        .type(data.invalidUser.password)

      cy.get('button')
        .click()

    })

  })

  it('Não deve permitir envio vazio', () => {

    cy.get('button')
      .click()

  })

})
