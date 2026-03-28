import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";

module {
  type OldActor = {};
  type NewActor = {
    apiKey : Text; // Store the Gemini API key
    analysisHistory : Map.Map<Principal.Principal, List.List<{
      input : Text;
      result : {
        verdict : Text;
        confidenceScore : Nat;
        credibilityScore : Nat;
        explanation : Text;
        keyIndicators : [Text];
        factSources : [Text];
        timestamp : Int;
      };
    }>>;
  };

  public func run(_old : OldActor) : NewActor {
    {
      apiKey = "";
      analysisHistory = Map.empty<Principal.Principal, List.List<{
        input : Text;
        result : {
          verdict : Text;
          confidenceScore : Nat;
          credibilityScore : Nat;
          explanation : Text;
          keyIndicators : [Text];
          factSources : [Text];
          timestamp : Int;
        };
      }>>();
    };
  };
};
