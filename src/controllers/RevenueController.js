
class RevenueController {

  async index(req, res) {
    try {
      res.render('revenue/index');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/revenue');
    }
  }
  async new(req, res) {
    try {
      res.render('revenue/new');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/revenue');
    }
  }
   async edit(req, res) {
    try {
      res.render('revenue/edit');
    } catch (error) {
      req.flash('info', error.message);
      return res.redirect('/revenue');
    }
  }
}

module.exports = new RevenueController();
