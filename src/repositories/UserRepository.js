const User = require('../models/User');

class UserRepository {

  async findByEmail(email) {
    return User.findOne({
      where: { email }
    });
  }

  async create(data) {
    return User.create(data);
  }
}

module.exports = new UserRepository();
