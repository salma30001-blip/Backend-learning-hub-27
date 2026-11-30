

/* We were tring to help Kaled to arrive to the his customer Ahmed in time Becuase he has lost his way 

   
    *and the food must be deleivered on time
    */
// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName="Ahmed";
const pizzaFlavor="pepperoni";


// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel=10;
console.log(typeof hungerLevel);
let isPizzaHot=true;
console.log(typeof isPizzaHot);
let deliveryAddress="Cairo";
console.log(typeof deliveryAddress);


// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let kaledTotal="85";
let tip=15;
console.log(Number(kaledTotal)+tip+Number(true));



// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let totalBill=kaledTotal+tip;
let minutesWaiting=45+15;
if(minutesWaiting%2==0){
   console.log("even")
}else{
   console.log("odd")
}


// ==========================================
// 5️⃣ Operator Precedence
// ==========================================


let calculate=2+3*4-1;
let calculate2=(2 + 3) * (4 - 1);
console.log(calculate);
console.log(calculate2);



// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
// - If `isPizzaHot` is `true` AND `hungerLevel > 7` → log `"OPEN THE DOOR AND SPRINT"`
// - Else if hunger is between 5–7 → log `"Walk, you have dignity"`
// - Else → log `"Order sushi next time"`
if(isPizzaHot==true && hungerLevel>7){
    console.log("OPEN THE DOOR AND SPRINT");

}else if(hungerLevel>=5 && hungerLevel<=7){
    console.log("Walk, you have dignity");
}else{
    console.log("Order sushi next time")
}



// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
// - `hungerLevel > 5` is an **expression** (produces a value)
// it helps us to know whether the value is true for that condition or not and

// - `if (hungerLevel > 5) { ... }` is a **statement** (performs an action)

//  then it can decide whether to execute the statement or not ;





// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase());
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper"))



// ==========================================
// 9️⃣ Template Literals
// ==========================================
// Include `studentName`, `pizzaFlavor`, `totalBill`, and `minutesWaiting` in one sentence.

console.log(`studentName :${studentName}, pizzaFavor : ${pizzaFlavor}, totalBill : ${totalBill} and  minutesWaiting : ${minutesWaiting}`);

// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================
let toppings=["onion","cheese","olives"];
//  Create an object `order` with keys: `customer`, `flavor`, `isDelivered` (set to `false`)
// - After the pizza arrives, update `isDelivered` to `true`
let order = {
customer:"Ahmed",
flavor:"pepproni",
isDelivered:false

}
order.isDelivered=true;




// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
//This function calculate the sum of the price and tip together
function CalculateTotal(price, tip){
    return price+tip;
}
const CalculateTotal2 =(price,tip)=> {return price+tip;}


let c1=CalculateTotal(kaledTotal,tip);
let c2=CalculateTotal2(kaledTotal,tip);
console.log(c1,c2);
// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let Kaled=["Ahmed", "Sara", "Mona", "Tarek"];
for(let i=0;i<4;i++){
    if(Kaled[i]=="Ahmed"){
        console.log(`Delevring to ${Kaled[i]}`)
        break;
    }else{
                console.log(`Delevring to ${Kaled[i]}`)

    }
}



// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
