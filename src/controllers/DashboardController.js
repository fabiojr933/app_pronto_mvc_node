
class DashboardController {

    async index(req, res) {console.log(req.session.user);
        res.render('dashboard/index');
    }
}

module.exports = new DashboardController();
