/**
 * Seminar 2.1 Blockchain primitive
 */

const SHA256 = require('ethereum-cryptography/sha256').sha256;
const utf8ToBytes = require('ethereum-cryptography/utils').utf8ToBytes;


class Block {
    constructor(data){
        this.data = data;      // Here we simplify data, let it be just a simple string
        this.previousHash = null;
    }

    toHash(){
        const hashBytes = utf8ToBytes(this.data + this.previousHash);
        return SHA256(hashBytes);        // a hash as byte array
    }
}


class Blockchain {
  constructor() {
    // создаём цепочку, где первый блок — генезис
    const genesis = new Block('Genesis Block');
    genesis.previousHash = '0'; // у первого блока нет предшественника
    this.chain = [genesis];
  }

    addBlock(block) {
    // получаем предыдущий блок
    const previousBlock = this.chain[this.chain.length - 1];
    // сохраняем его хэш в новом блоке
    block.previousHash = previousBlock.toHash();
    // добавляем новый блок в цепочку
    this.chain.push(block);
  }

   isValid() {
    // проверяем всю цепочку, начиная со второго блока
    for (let i = 1; i < this.chain.length; i++) {
      const current = this.chain[i];
      const previous = this.chain[i - 1];

      // пересчитываем хэш и сравниваем
      if (current.previousHash.toString() !== previous.toHash().toString()) {
        return false;
      }
    }
    return true;
  }
}

module.exports = { Block, Blockchain };
