import { bitsetTest } from "./testUtils";

bitsetTest(({ name, build, arrayEqual }) => {
  describe(name, () => {
    it("Testing trim", () => {
      const ai = [1, 2, 4, 5, 10, 31, 32, 63, 64, 127, 2030];
      const mb = build(ai);
      const mb2 = mb.clone();
      mb2.trim();
      const a = mb2.array();
      arrayEqual(a, ai); // bad value
      expect(mb.equals(mb2)).toBe(true); // bad trim/clone
    });
  });
});
