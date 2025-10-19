/**
 * Seminar 2.2 Transaction output
 */

const SHA256 = require('ethereum-cryptography/sha256').sha256;
const utf8ToBytes = require('ethereum-cryptography/utils').utf8ToBytes;


class Transaction {
  constructor(from, to, value) {
    // --- TODO 1 ---
    // Инициализируем основные поля транзакции:
    this.from = from;   // адрес отправителя
    this.to = to;       // адрес получателя
    this.value = value; // сумма перевода
    this.spent = false; // флаг — проведена ли транзакция
    this.hash = this.toHash(); // хэш самой транзакции
  }

  // вспомогательный метод: формируем хэш из данных транзакции
  toHash() {
    const bytes = utf8ToBytes(this.from + this.to + this.value);
    return SHA256(bytes);
  }

  spend() {
    // --- TODO 2 ---
    // Проверяем, не была ли транзакция уже проведена
    if (this.spent) {
      throw new Error('Already spended!');
    }

    // Отмечаем как потраченную
    this.spent = true;
  }
}

module.exports = { Transaction }
