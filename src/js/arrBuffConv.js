export default class ArrayBufferConverter {
  constructor() {
    this.buffer = undefined;
  }

  load(buffer) {
    this.buffer = buffer;
  }

  toString() {
    if (!this.buffer) {
      throw new Error('Buffer is not loaded');
    }

    const uint16Array = new Uint16Array(this.buffer);
    let result = '';

    for (let i = 0; i < uint16Array.length; i++) {
      result += String.fromCharCode(uint16Array[i]);
    }

    return result;
  }
}

