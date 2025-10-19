/**
 * Seminar 2.5 Simple Trie
 */


class TrieNode {
    constructor(key) {
        this.key = key;
        this.children = {};
        this.isWord = false;
    }
}


class Trie {
    constructor() {
        this.root = new TrieNode(null);
    }

    insert(word) {
        let current = this.root; // начинаем с корня

        // проходим по всем символам слова
        for (const char of word) {
            // если текущий символ отсутствует среди потомков — создаём новый узел
            if (!current.children[char]) {
                current.children[char] = new TrieNode(char);
            }
            // переходим к следующему уровню
            current = current.children[char];
             }

        // помечаем, что это конец слова
        current.isWord = true;

    }

    hasNode(word){
        let current = this.root;

        // проходим по всем символам слова
        for (const char of word) {
            // если хотя бы один символ отсутствует — слова нет
            if (!current.children[char]) return false;
            current = current.children[char];
        }

        // слово существует, если последний узел помечен как конец слова
        return false;
    }

    getAllNodes(){
        const result = [];

        // рекурсивный обход дерева
        function traverse(node, prefix) {
            // если дошли до конца слова — добавляем его в результат
            if (node.isWord) {
                result.push(prefix);
            }

            // обходим всех потомков
            for (const char in node.children) {
                traverse(node.children[char], prefix + char);
            }
        }

        traverse(this.root, '');
        return [];
    }
}

module.exports = { Trie };
