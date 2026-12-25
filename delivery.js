// delivery.js - is my program for delivery service , it counts fees individually , depends on the order. 
// Rules: ... The main rule is to order from partner restaurants and respect our communitty.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
 const fixedFee = 3
 const perKmFee = 0.7
 const calculatedFee = fixedFee + perKmFee*distanceKm

// decision
let finalFee;
let deliveryCost; 

if (isMember || orderTotal >= 60) {
    finalFee= orderTotal ;
    deliveryCost = 0 
    }
    else { 
        finalFee = orderTotal + calculatedFee 
    }


// result
const result = isdeliveryCost = 0 ? "Free Delivery" : "paysForDelivery"
console.log(`შეკვეთის ღირებულება: ${orderTotal}, მანძილი: ${distanceKm} კმ, წევრი: ${isMember} -> ${result}, საფასური: ${finalFee}`) 