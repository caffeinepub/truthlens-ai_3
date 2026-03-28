import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface AnalysisEntry {
    result: AnalysisResult;
    input: string;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface AnalysisResult {
    factSources: Array<string>;
    explanation: string;
    credibilityScore: bigint;
    verdict: string;
    confidenceScore: bigint;
    keyIndicators: Array<string>;
    timestamp: bigint;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface backendInterface {
    analyzeText(text: string): Promise<AnalysisResult>;
    analyzeUrl(url: string): Promise<AnalysisResult>;
    clearHistory(): Promise<void>;
    compareTexts(text1: string, text2: string): Promise<{
        first: AnalysisResult;
        second: AnalysisResult;
    }>;
    getHistory(): Promise<Array<AnalysisEntry>>;
    makeGetOutcall(url: string): Promise<string>;
    setApiKey(key: string): Promise<void>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
}
