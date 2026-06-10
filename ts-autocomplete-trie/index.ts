class TrieNode {
  public readonly children: Record<string, TrieNode>;
  public isEndOfWord: boolean;

  constructor() {
    this.children = {};
    this.isEndOfWord = false;
  }
}

class Trie {
  private readonly root: TrieNode;

  constructor() {
    this.root = new TrieNode();
  }

  public insert(word: string): void {
    let current = this.root;
    for (let i = 0; i < word.length; i += 1) {
      const char = word[i];
      if (char !== undefined) {
        let child = current.children[char];
        if (child === undefined) {
          child = new TrieNode();
          current.children[char] = child;
        }
        current = child;
      }
    }
    current.isEndOfWord = true;
  }

  public findNode(prefix: string): TrieNode | null {
    let current = this.root;
    for (let i = 0; i < prefix.length; i += 1) {
      const char = prefix[i];
      if (char !== undefined) {
        const child = current.children[char];
        if (child === undefined) {
          return null;
        }
        current = child;
      }
    }
    return current;
  }

  public collectWords(node: TrieNode, prefix: string, results: string[]): void {
    if (node.isEndOfWord) {
      results.push(prefix);
    }
    const keys = Object.keys(node.children);
    for (let i = 0; i < keys.length; i += 1) {
      const char = keys[i];
      if (char !== undefined) {
        const child = node.children[char];
        if (child !== undefined) {
          this.collectWords(child, prefix + char, results);
        }
      }
    }
  }

  public search(prefix: string): string[] {
    const results: string[] = [];
    const prefixNode = this.findNode(prefix);
    if (prefixNode !== null) {
      this.collectWords(prefixNode, prefix, results);
    }
    return results;
  }
}

function createAutoComplete(data: string[]): (prefix: string) => string[] {
  const trie = new Trie();
  for (let i = 0; i < data.length; i += 1) {
    const word = data[i];
    if (word !== undefined) {
      trie.insert(word);
    }
  }
  return (prefix: string): string[] => {
    return trie.search(prefix);
  };
}

export { createAutoComplete };
