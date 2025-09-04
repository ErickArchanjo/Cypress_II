describe('Página de cadastro', () => {
  beforeEach(() => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="submit-button"]').click();
    cy.intercept('POST', 'https://adopet-api-i8qu.onrender.com/adotante/login', {
      statusCode: 401, }).as('stubPost');
  });
  
  it('Deve checar o erro de campos vazios', () => {
    cy.contains('É necessário informar um endereço de email').should('be.visible');
    cy.contains('Insira sua senha').should('be.visible');
  });

  it('Deve falhar mesmo que os campos estejam preenchidos corretamente', () => {
    cy.login('erick-archanjo@hotmail.com', 'Senha124');
    cy.wait('@stubPost')
    cy.contains('Falha no login. Consulte suas credenciais.').should('be.visible');
  });
});