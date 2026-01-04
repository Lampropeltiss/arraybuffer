import getBuffer from "../getBuff"

test('should return ArrayBuffer with correct data', () => {
    const buffer = getBuffer();
    const data = '{"data":{"user":{"id":1,"name":"Hitman","level":10}}}';

    const str = String.fromCharCode(...new Uint16Array(buffer));

    expect(buffer).toBeInstanceOf(ArrayBuffer);
    expect(str).toBe(data);
});