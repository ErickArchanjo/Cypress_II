describe('Página de cadastro', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="register-button"]').click();
  })

  it('Deve preencher os campos corretamente para cadastrar um novo usuário', () => {
    cy.cadastro('Erick Archanjo de Jesus', 'erick-archanjo@hotmail.com','Senha123','Senha123');

    

  }) 
})