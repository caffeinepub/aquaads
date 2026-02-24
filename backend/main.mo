import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Migration "migration";

(with migration = Migration.run)
actor {
  type BusinessType = {
    #smallBusiness;
    #startup;
    #brand;
    #other;
  };

  type CampaignDetails = {
    city : Text;
    quantity : Nat;
  };

  public type RegisteredBusiness = {
    id : Text;
    name : Text;
    contactPerson : Text;
    email : Text;
    phone : Text;
    businessType : BusinessType;
    description : Text;
    campaignDetails : CampaignDetails;
    registeredAt : Time.Time;
    logoUrl : ?Text;
    brandColor : ?Text;
    tagline : ?Text;
  };

  module RegisteredBusiness {
    public func compare(b1 : RegisteredBusiness, b2 : RegisteredBusiness) : Order.Order {
      Text.compare(b1.id, b2.id);
    };
  };

  let businesses = Map.empty<Text, RegisteredBusiness>();

  public shared ({ caller }) func registerBusiness(
    id : Text,
    name : Text,
    contactPerson : Text,
    email : Text,
    phone : Text,
    businessType : BusinessType,
    description : Text,
    city : Text,
    quantity : Nat,
    logoUrl : ?Text,
    brandColor : ?Text,
    tagline : ?Text,
  ) : async () {
    let business : RegisteredBusiness = {
      id;
      name;
      contactPerson;
      email;
      phone;
      businessType;
      description;
      campaignDetails = {
        city;
        quantity;
      };
      registeredAt = Time.now();
      logoUrl;
      brandColor;
      tagline;
    };
    businesses.add(id, business);
  };

  public query func getAllBusinesses() : async [RegisteredBusiness] {
    businesses.values().toArray().sort();
  };
};
