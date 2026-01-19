
class ExpenseController {

  async index(req, res) {
    try {
      res.render('expense/index');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/expense');
    }
  }
  async new(req, res) {
    try {
      res.render('expense/new');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/expense');
    }
  }
   async edit(req, res) {
    try {
      res.render('expense/edit');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/expense');
    }
  }
}

module.exports = new ExpenseController();
