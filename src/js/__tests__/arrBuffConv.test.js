import ArrayBufferConverter from "../arrBuffConv";
import getBuffer from "../getBuff";

describe('ArrayBufferConverter', () => {
  let converter;

  beforeEach(() => {
    converter = new ArrayBufferConverter();
  });

  test('should load buffer', () => {
    const buffer = getBuffer();
    converter.load(buffer);
    expect(converter.buffer).toBe(buffer);
  });

  test('should make correct string from buffer', () => {
    const buffer = getBuffer();
    converter.load(buffer);
    const result = converter.toString();
    
    const expected = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';
    expect(result).toBe(expected);
  });

  test('should throw an error if buffer is not loaded', () => {
    expect(() => converter.toString()).toThrow('Buffer is not loaded');
  });
});
