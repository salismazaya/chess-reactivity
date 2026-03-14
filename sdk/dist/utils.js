/**
 * Chess piece type constants
 */
export var PieceType;
(function (PieceType) {
    PieceType[PieceType["Empty"] = 0] = "Empty";
    PieceType[PieceType["Pawn"] = 1] = "Pawn";
    PieceType[PieceType["Bishop"] = 2] = "Bishop";
    PieceType[PieceType["Knight"] = 3] = "Knight";
    PieceType[PieceType["Rook"] = 4] = "Rook";
    PieceType[PieceType["Queen"] = 5] = "Queen";
    PieceType[PieceType["King"] = 6] = "King";
})(PieceType || (PieceType = {}));
/**
 * Encodes a chess move into the 16-bit format used by the smart contract.
 * format: [4 bits extra (promotion)] [6 bits from] [6 bits to]
 */
export function encodeMove(from, to, extra = 0) {
    return ((extra & 0xf) << 12) | ((from & 0x3f) << 6) | (to & 0x3f);
}
/**
 * Decodes a 16-bit move into its components.
 */
export function decodeMove(move) {
    return {
        from: (move >> 6) & 0x3f,
        to: move & 0x3f,
        extra: (move >> 12) & 0xf,
    };
}
/**
 * Converts a square in algebraic notation (e.g., 'e2') to a 0-63 index.
 */
export function squareToIndex(square) {
    if (!/^[a-h][1-8]$/.test(square)) {
        throw new Error(`Invalid square: ${square}`);
    }
    const file = square.charCodeAt(0) - 'a'.charCodeAt(0);
    const rank = parseInt(square[1]) - 1;
    return rank * 8 + file;
}
/**
 * Converts a 0-63 index to algebraic notation (e.g., 12 -> 'e2').
 */
export function indexToSquare(index) {
    if (index < 0 || index > 63) {
        throw new Error(`Invalid index: ${index}`);
    }
    const file = String.fromCharCode('a'.charCodeAt(0) + (index % 8));
    const rank = Math.floor(index / 8) + 1;
    return `${file}${rank}`;
}
