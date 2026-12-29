import { bitsetTest } from "./testUtils";

bitsetTest(({ name, build, arrayEqual }) => {
  describe(name, () => {
    it("Testing remove", () => {
      const mb = build([0, 1, 2, 3]);
      arrayEqual(mb.array(), [0, 1, 2, 3]);
      mb.remove(3);
      mb.remove(10);
      arrayEqual(mb.array(), [0, 1, 2]);
      expect(mb.size()).toBe(3);

      mb.remove(2);
      arrayEqual(mb.array(), [0, 1]);
      expect(mb.size()).toBe(2);

      mb.remove(0);
      arrayEqual(mb.array(), [1]);
      expect(mb.size()).toBe(1);

      mb.remove(0);
      arrayEqual(mb.array(), [1]);
      expect(mb.size()).toBe(1);

      const arr = [];
      mb.addRange(0, 500);

      for (let i = 0; i < 500; i++) {
        arr.push(i);
      }
      arr.splice(128, 1);
      mb.remove(128);

      arrayEqual(mb.array(), arr);
      expect(mb.size()).toBe(499);
    });
  });
});
