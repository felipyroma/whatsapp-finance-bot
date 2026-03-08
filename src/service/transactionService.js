const repository = require("../repository/transactionRepository");

async function register(data) {

  const category = data.description;
  const date = new Date();

  await repository.save({
    type: data.type,
    amount: data.amount,
    description: data.description,
    category,
    date
  });

}

module.exports = { register };