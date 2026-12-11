describe('APIS - Demoblaze Signup y Login', () => {
    const username = 'gladys_' + Date.now();
    const password = '123456';
  
    it('1. Crear usuario nuevo', () => {
      cy.request('POST', 'https://api.demoblaze.com/signup', {
        username: username,
        password: password
      }).then((res) => {
        expect(res.status).to.eq(200);
      });
    });
  
    it('2. Crear usuario duplicado debe dar error', () => {
      cy.request({
        method: 'POST',
        url: 'https://api.demoblaze.com/signup',
        body: { username: username, password: password },
        failOnStatusCode: false
      }).then((res) => {
        expect(res.body.errorMessage).to.include('This user already exist');
      });
    });
  
    it('3. Login con datos correctos', () => {
      cy.request('POST', 'https://api.demoblaze.com/login', {
        username: username,
        password: password
      }).then((res) => {
        expect(res.status).to.eq(200);
        expect(res.body).to.include('Auth_token');
      });
    });
  
    it('4. Login con contrasena incorrecta debe fallar', () => {
      cy.request({
        method: 'POST',
        url: 'https://api.demoblaze.com/login',
        body: { username: username, password: 'mala123' },
        failOnStatusCode: false
      }).then((res) => {
        expect(res.body.errorMessage).to.include('Wrong password');
      });
    });
  });