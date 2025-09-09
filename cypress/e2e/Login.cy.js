describe('Página de cadastro', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="login-button"]').click();
  });
  
  
  it('Deve checar a etapa de login', () => {

    cy.login('erick-archanjo@hotmail.com', 'Senha123');
    
  

  })

})