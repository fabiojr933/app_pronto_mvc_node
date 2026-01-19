const UserService = require('../services/UserService.js');

class LoginController {

  async index(req, res) {
    try {      
      res.render('login/index');
    } catch (error) {

    }
  }

  async new(req, res) {
    try {
      res.render('login/new');
    } catch (error) {
      console.error(error);
      res.status(500).send(error.message);
    }
  }
  async save(req, res) {
    try {
      await UserService.save(req.body);
      req.flash('info', 'Cadastro realizado com sucesso');
      return res.redirect('/login');
    } catch (error) {
      req.flash('info', 'Erro: ' + error.message);
      return res.redirect('/login');
    }
  }
  async authenticate(req, res) {
    try {
      const user = await UserService.authenticate(req.body);
    
      req.session.user = {
        id: user.id,
        name: user.name,
        email: user.email,
        token: user.token
      };

      req.flash('info', 'Login realizado com sucesso');
      return res.redirect('/dashboard');

    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/login');
    }
  }
  async logout(req, res) {
    req.session.destroy(() => {
      res.redirect('/login');
    });
  }
}

module.exports = new LoginController();
