describe('Navegação da Aplicação', () => {

  it('Deve carregar página de login corretamente', () => {

    cy.visit('/')

    cy.url()
      .should('include', 'mockbank')

    cy.get('body')
      .should('be.visible')

  })

})
