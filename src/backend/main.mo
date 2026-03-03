import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  type SubscriptionPlan = {
    #weekly;
    #monthly;
    #custom;
    #corporate;
  };

  type Enquiry = {
    name : Text;
    phone : Text;
    location : Text;
    plan : SubscriptionPlan;
  };

  let enquiries = List.empty<Enquiry>();

  public shared ({ caller }) func submitEnquiry(name : Text, phone : Text, location : Text, plan : SubscriptionPlan) : async () {
    if (name.isEmpty() or phone.isEmpty() or location.isEmpty()) {
      Runtime.trap("All fields are required");
    };

    let enquiry : Enquiry = {
      name;
      phone;
      location;
      plan;
    };

    enquiries.add(enquiry);
  };

  public query ({ caller }) func getAllEnquiries() : async [Enquiry] {
    enquiries.toArray();
  };
};
