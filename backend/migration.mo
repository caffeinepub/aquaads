import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Time "mo:core/Time";

module {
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

  type OldRegisteredBusiness = {
    id : Text;
    name : Text;
    contactPerson : Text;
    email : Text;
    phone : Text;
    businessType : BusinessType;
    description : Text;
    campaignDetails : CampaignDetails;
    registeredAt : Time.Time;
  };

  module OldRegisteredBusiness {
    public func compare(b1 : OldRegisteredBusiness, b2 : OldRegisteredBusiness) : Order.Order {
      Text.compare(b1.id, b2.id);
    };
  };

  type NewRegisteredBusiness = {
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

  module NewRegisteredBusiness {
    public func compare(b1 : NewRegisteredBusiness, b2 : NewRegisteredBusiness) : Order.Order {
      Text.compare(b1.id, b2.id);
    };
  };

  type OldActor = {
    businesses : Map.Map<Text, OldRegisteredBusiness>;
  };

  type NewActor = {
    businesses : Map.Map<Text, NewRegisteredBusiness>;
  };

  public func run(old : OldActor) : NewActor {
    let newBusinesses = old.businesses.map<Text, OldRegisteredBusiness, NewRegisteredBusiness>(
      func(_id, oldBusiness) {
        {
          id = oldBusiness.id;
          name = oldBusiness.name;
          contactPerson = oldBusiness.contactPerson;
          email = oldBusiness.email;
          phone = oldBusiness.phone;
          businessType = oldBusiness.businessType;
          description = oldBusiness.description;
          campaignDetails = oldBusiness.campaignDetails;
          registeredAt = oldBusiness.registeredAt;
          logoUrl = null;
          brandColor = null;
          tagline = null;
        };
      }
    );
    { businesses = newBusinesses };
  };
};
