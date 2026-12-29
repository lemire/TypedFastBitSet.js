import { bitsetTest } from "./testUtils";

bitsetTest(({ name, build, arrayEqual }) => {
  describe(name, () => {
    it("Testing flip", () => {
      const mb = build();
      mb.add(1);
      mb.add(10);
      mb.add(20);

      mb.flip(10);

      arrayEqual(mb.array(), [1, 20]);

      mb.addRange(200, 500);

      mb.flip(350);
      const arr = [1, 20];
      for (let i = 200; i < 350; i++) {
        arr.push(i);
      }
      for (let i = 351; i < 500; i++) {
        arr.push(i);
      }
      arrayEqual(mb.array(), arr);
      expect(mb.size()).toBe(301);
    });
  });
});
