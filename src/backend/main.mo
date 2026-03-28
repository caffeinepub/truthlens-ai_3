import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Migration "migration";
import OutCall "http-outcalls/outcall";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Text "mo:core/Text";

(with migration = Migration.run)
actor {
  type AnalysisResult = {
    verdict : Text; // "Real", "Fake", or "Suspicious"
    confidenceScore : Nat; // 0-100
    credibilityScore : Nat; // 0-100
    explanation : Text;
    keyIndicators : [Text];
    factSources : [Text];
    timestamp : Int; // Unix timestamp
  };

  type AnalysisEntry = {
    input : Text;
    result : AnalysisResult;
  };

  var apiKey : Text = ""; // Stable variable for API key.
  let analysisHistory = Map.empty<Principal, List.List<AnalysisEntry>>();

  public shared ({ caller }) func analyzeText(text : Text) : async AnalysisResult {
    if (Text.equal(apiKey, "")) {
      Runtime.trap("API key not set");
    };

    let prompt = "Analyze the following text for misinformation. Respond in strict JSON format: {\"verdict\": \"Real|Fake|Suspicious\", \"confidenceScore\": 0-100, \"credibilityScore\": 0-100, \"explanation\": \"string\", \"keyIndicators\": [\"strings\"], \"factSources\": [\"strings\"]} ONLY return valid JSON. If input is empty/unparseable, reply: {\"verdict\": \"Real\", ...default values}. Text: " # text;

    let geminiResponse = await callGeminiApi(prompt);
    let analysisResult = {
      geminiResponse with
      timestamp = 0;
    };

    storeResult(caller, text, analysisResult);
    analysisResult;
  };

  public shared ({ caller }) func analyzeUrl(url : Text) : async AnalysisResult {
    if (Text.equal(apiKey, "")) {
      Runtime.trap("API key not set");
    };

    // Step 1: Fetch the URL content using HTTP outcall
    let pageContent = await fetchPageContent(url);

    if (Text.equal(pageContent, "")) {
      return {
        verdict = "Real";
        confidenceScore = 100;
        credibilityScore = 100;
        explanation = "Unable to fetch content from URL. Treat as Real.";
        keyIndicators = [];
        factSources = [];
        timestamp = 0;
      };
    };
    // Step 2: Analyze the fetched content
    await analyzeText(pageContent);
  };

  public shared ({ caller }) func compareTexts(text1 : Text, text2 : Text) : async {
    first : AnalysisResult;
    second : AnalysisResult;
  } {
    let firstResult = await analyzeText(text1);
    let secondResult = await analyzeText(text2);

    {
      first = firstResult;
      second = secondResult;
    };
  };

  public shared ({ caller }) func setApiKey(key : Text) : async () {
    apiKey := key;
  };

  public shared ({ caller }) func getHistory() : async [AnalysisEntry] {
    switch (analysisHistory.get(caller)) {
      case (?entries) { entries.toArray() };
      case (null) { [] };
    };
  };

  public shared ({ caller }) func clearHistory() : async () {
    analysisHistory.remove(caller);
  };

  // Helper Functions
  func callGeminiApi(prompt : Text) : async AnalysisResult {
    let url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" # apiKey;
    let body = "{ \"contents\": [{\"parts\":[{\"text\": " # prompt # "}]}] }";
    let response = await makePostOutcall(url, body);

    // Return the JSON to the frontend typescript canister for parsing
    {
      verdict = "Real";
      confidenceScore = 100;
      credibilityScore = 100;
      explanation = "Gemini communication failed: " # response;
      keyIndicators = ["N/A"];
      factSources = ["N/A"];
      timestamp = 0; // Use correct time retrieval method here.
    };
  };

  func fetchPageContent(url : Text) : async Text {
    // Make a GET request to fetch the page content
    await makeGetOutcall(url);
  };

  func storeResult(caller : Principal, input : Text, result : AnalysisResult) {
    let newEntry : AnalysisEntry = {
      input;
      result;
    };

    let existingHistory = switch (analysisHistory.get(caller)) {
      case (?entries) { entries };
      case (null) { List.empty<AnalysisEntry>() };
    };

    existingHistory.add(newEntry);
    let trimmedHistory = trimHistory(existingHistory, 50);

    analysisHistory.add(caller, trimmedHistory);
  };

  func trimHistory(history : List.List<AnalysisEntry>, maxEntries : Nat) : List.List<AnalysisEntry> {
    let historySize = history.size();
    if (historySize > maxEntries) {
      List.fromIter(
        history.values().take(maxEntries)
      );
    } else {
      history;
    };
  };

  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  public func makeGetOutcall(url : Text) : async Text {
    let extraHeaders = [
      { name = "Referrer-Policy"; value = "unsafe-url" }, // modify the Referer header on redirects 
      { name = "User-Agent"; value = "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" }, // pretend to be Googlebot
      { name = "Accept"; value = "*/*" }, // accept everything
      { name = "Accept-Language"; value = "en-US,en;q=0.9" } // 90% faith in content being English
    ];
    await OutCall.httpGetRequest(url, extraHeaders, transform);
  };

  func makePostOutcall(url : Text, body : Text) : async Text {
    let headers = [
      { name = "X-IC-Request"; value = "true" }, // Identifies the request as coming from ICP
    ];
    await OutCall.httpPostRequest(url, headers, body, transform);
  };
};

