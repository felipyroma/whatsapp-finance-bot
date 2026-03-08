function parseMessage(text) {

  text = text.toLowerCase();

  const expense = text.match(/gastei (\d+) (.+)/);
  const income = text.match(/recebi (\d+) (.+)/);

  if (expense) {
    return {
      type: "expense",
      amount: parseFloat(expense[1]),
      description: expense[2]
    };
  }

  if (income) {
    return {
      type: "income",
      amount: parseFloat(income[1]),
      description: income[2]
    };
  }

  return null;
}

module.exports = parseMessage;