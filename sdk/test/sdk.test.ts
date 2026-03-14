import { expect } from "chai";
import { encodeMove, squareToIndex, PieceType } from "../src/utils";

describe("SDK Utilities", function () {
    it("Should correctly convert square to index", function () {
        expect(squareToIndex("a1")).to.equal(0);
        expect(squareToIndex("e2")).to.equal(12);
        expect(squareToIndex("h8")).to.equal(63);
    });

    it("Should correctly encode a move", function () {
        // e2 (12) to e4 (28)
        const move = encodeMove(12, 28);
        expect(move).to.equal(796);
    });

    it("Should encode move with promotion", function () {
        // e7 (52) to e8 (60), promote to Queen (5)
        const move = encodeMove(52, 60, PieceType.Queen);
        expect(move).to.equal((5 << 12) | (52 << 6) | 60);
    });
});
