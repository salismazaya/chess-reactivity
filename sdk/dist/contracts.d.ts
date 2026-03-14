import { ethers } from "ethers";
export declare const GAME_ABI: string[];
export declare const CHESS_ABI: string[];
export declare class ChessSDK {
    contract: ethers.Contract;
    constructor(contract: ethers.Contract);
    static connect(address: string, runner: ethers.ContractRunner): ChessSDK;
    getStartState(): Promise<bigint>;
    getInitialWhiteState(): Promise<number>;
    getInitialBlackState(): Promise<number>;
}
export declare class GameSDK {
    contract: ethers.Contract;
    constructor(contract: ethers.Contract);
    static connect(address: string, runner: ethers.ContractRunner): GameSDK;
    createGame(): Promise<ethers.ContractTransactionResponse>;
    joinGame(gameId: bigint | number): Promise<ethers.ContractTransactionResponse>;
    move(gameId: bigint | number, moveValue: number): Promise<ethers.ContractTransactionResponse>;
    getGame(gameId: bigint | number): Promise<[bigint, string, string, boolean]>;
    getMoves(gameId: bigint | number): Promise<number[]>;
}
