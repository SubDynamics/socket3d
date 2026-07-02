class LinkedListNode {
  key: string | null;
  value: string | null;
  prev: LinkedListNode | null;
  next: LinkedListNode | null;

  constructor(key: string | null, value: string | null) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

/**
 * LRU (Least Recently Used) Cache Implementation
 *
 * Provides a fixed-size cache that evicts the least recently used items
 * when capacity is exceeded.
 * Supports efficient retrieval and insertion of key-value pairs while
 * maintaining LRU order.
 *
 * Uses Doubly Linked List to efficiently track and update the order
 * of recently used items.
 */

export class LRUcache {
  capacity: number;
  cache: Map<string, LinkedListNode>;
  head: LinkedListNode;
  tail: LinkedListNode;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map<string, LinkedListNode>();
    this.head = new LinkedListNode(null, null);
    this.tail = new LinkedListNode(null, null);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private removeNode(node: LinkedListNode): void {
    const prev = node.prev;
    const next = node.next;
    if (prev) prev.next = next;
    if (next) next.prev = prev;
  }

  private addNode(node: LinkedListNode): void {
    const next = this.head.next;
    node.prev = this.head;
    node.next = next;
    if (next) next.prev = node;
    this.head.next = node;
  }

  public get(key: string): string | null {
    if (!this.cache.has(key)) {
      return null;
    }
    const node = this.cache.get(key)!;
    this.removeNode(node);
    this.addNode(node);
    return node.value;
  }

  public put(key: string, value: string): void {
    if (this.cache.has(key)) {
      this.removeNode(this.cache.get(key)!);
    }
    const newNode = new LinkedListNode(key, value);
    this.addNode(newNode);
    this.cache.set(key, newNode);

    if (this.cache.size > this.capacity) {
      const tailPrev = this.tail.prev!;
      this.removeNode(tailPrev);
      this.cache.delete(tailPrev.key!);
    }
  }
}
