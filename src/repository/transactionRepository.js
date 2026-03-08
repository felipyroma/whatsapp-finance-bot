const db = require("../db/connection");

async function save(transaction) {

  const query = `
    INSERT INTO transactions(type, amount, description, category, date)
    VALUES ($1,$2,$3,$4,$5)
  `;

  const values = [
    transaction.type,
    transaction.amount,
    transaction.description,
    transaction.category,
    transaction.date
  ];

  await db.query(query, values);
}

module.exports = { save };