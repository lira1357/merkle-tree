/**
 * Seminar 2.3 Binary search tree
 */

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}


class Tree {
    constructor() {
        this.root = null;
    }

// Метод 1: добавление узла в дерево
  addNode(node) {
    // Если дерево пустое — новый узел становится корнем
    if (!this.root) {
      this.root = node;
      return;
    }

    // Вспомогательная рекурсивная функция для вставки
    const insert = (current, newNode) => {
      // если значение нового узла меньше — идём влево
      if (newNode.data < current.data) {
        if (!current.left) {
          current.left = newNode; // вставляем слева
        } else {
          insert(current.left, newNode); // продолжаем спуск
        }
      }
      // если значение больше — идём вправо
      else if (newNode.data > current.data) {
        if (!current.right) {
          current.right = newNode; // вставляем справа
        } else {
          insert(current.right, newNode);
        }
      }
      // если значение совпадает — ничего не делаем (в BST значения уникальны)
    };

    insert(this.root, node);
  }

  // Метод 2: проверка наличия узла по значению
  hasNode(data) {
    const search = (current) => {
      // если дошли до конца — узел не найден
      if (!current) return false;

      // если совпало — нашли
      if (current.data === data) return true;

      // если меньше — ищем влево, если больше — вправо
      if (data < current.data) return search(current.left);
      else return search(current.right);
    };

    return search(this.root);
  }
}

module.exports = { Node, Tree };