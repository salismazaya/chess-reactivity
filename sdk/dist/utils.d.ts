/**
 * Chess piece type constants
 */
export declare enum PieceType {
    Empty = 0,
    Pawn = 1,
    Bishop = 2,
    Knight = 3,
    Rook = 4,
    Queen = 5,
    King = 6
}
/**
 * Encodes a chess move into the 16-bit format used by the smart contract.
 * format: [4 bits extra (promotion)] [6 bits from] [6 bits to]
 */
export declare function encodeMove(from: number, to: number, extra?: number): number;
/**
 * Decodes a 16-bit move into its components.
 */
export declare function decodeMove(move: number): {
    from: number;
    to: number;
    extra: number;
};
/**
 * Converts a square in algebraic notation (e.g., 'e2') to a 0-63 index.
 */
export declare function squareToIndex(square: string): number;
/**
 * Converts a 0-63 index to algebraic notation (e.g., 12 -> 'e2').
 */
export declare function indexToSquare(index: number): string;
