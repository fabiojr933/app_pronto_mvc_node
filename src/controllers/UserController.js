const UserService = require('../services/UserService.js');

class UserController {

  async index(req, res) {
    try {
      res.render('user/index');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/user');
    }
  }
  async new(req, res) {
    try {
      res.render('user/new');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/user');
    }
  }
   async edit(req, res) {
    try {
      res.render('user/edit');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/user');
    }
  }
}

module.exports = new UserController();
