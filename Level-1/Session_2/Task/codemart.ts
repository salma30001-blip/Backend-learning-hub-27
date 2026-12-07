

 //Part 0 - The Buggy JavaScript

// function calculateOrderTotal(items, discount){
//     let total=0;
//     for(let i=0;i<items.length;i++){
//         total+=items[i].price*items[i].quantity;
//     }
// }
// let order={
//     customer: "Layla",
//     items:[
//         { price: "250 EGP", quantity: 2 },
// { price: 100, quantity: 1 }
//     ]
// }
// console.log(calculateOrderTotal(order.items, "50"));
//**Think about it:** the total is `NaN` and reading `city` crashes. Why didn't JavaScript warn you before running?
//bec we didn't specify the types of the varu=iables that we are dealing with 
// console.log(order.shippingAddress.city);

// ============================================================
// Part 1 - Add Types
// ============================================================
type itemstatus={
    price:number,
    quantity:number
}
// let order={
//     customer: "Layla",
//     items:[
//         { price: "250 EGP", quantity: 2 },
// { price: 100, quantity: 1 }
//     ]
// }
// function calculateOrderTotal(items:itemstatus[], discount:number):number{
//     let total=0;
//     for(let i=0;i<items.length;i++){
//         total+=items[i]!.price*items[i]!.quantity;
//     }
//     return total-discount;
// }

// console.log(calculateOrderTotal(order.items, "50"));
// console.log(order.shippingAddress.city);



// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus="pending"|"shipped"|"delivered"|"cancelled";
function canCancelOrder(status: OrderStatus): boolean{
    if(status==="pending"||status==="shipped"){
        return true;
    }else{
        return false;
    }
}
// console.log(canCancelOrder("pending"));
// console.log(canCancelOrder("delivered"))
// console.log(canCancelOrder("refunded"))
//Argument of type refunded is not assignable to parameter of type OrderStatus;





// ============================================================
// Part 3 - Warehouse Bins
// ============================================================
type  WarehouseBin=[aisle:number,shelf:number];
let value:WarehouseBin=[4,12];
// console.log(value);
// let fail:WarehouseBin=(10,"A");
//Type 'string' is not assignable to type WarehouseBin



// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
 interface Product{id: string, name: string, price: number, costPrice: number} ;
interface OrderItem{product: Product, quantity: number} ;
interface  Order{ id: string, customer: string, items: OrderItem[], status: OrderStatus, shippedAt?: string,readonly createdAt: string}
// b) Create some data //
let product :Product={
id:"101",
name:"TV",
price:1000,
costPrice:500

}
let pendingOrder:Order={
    id:"101",
    customer:"Layla",
    status:"pending",
    createdAt:new Date().toISOString(),
    items:[{
        product:product,
        quantity:1
    }]
    //here items is an array of objects

}

// c) Ship it //
pendingOrder.status="shipped"
pendingOrder.shippedAt=new Date().toISOString()
// console.log(pendingOrder)
// pendingOrder.status = "refunded"
//type 'refunded' is not assignable to type orderStatus
// d) Test `readonly` //

// pendingOrder.createdAt = "2020-01-01"
//cannot assign to 'createAt' beacause it is A read-only property 
// e) Update the total function //
function calculateOrderTotal(items: OrderItem[], discount: number = 0): number{
let total=0;
    for(let i=0;i<items.length;i++){
   total+= items[i]!.product.price * items[i]!.quantity;
}
return total-discount;
}
// console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================

function findProductById(id:string | number){
    if(typeof id==="number"){
     id.toString();
    }
    if(product.id===id){ 
    return product.name;

    }else{
        console.log("Not Found")
    }
}
// console.log(findProductById("101"));
// console.log(findProductById(101));





// ============================================================
// Part 6 - Generics
// ============================================================
function getFirst<T>(array:T[]){
    if(array!==null){
        return array[0];
    }else{
        return "undefined"
    }
}
// console.log(getFirst(pendingOrder.items))
// console.log(getFirst(["salma","ahmed"]))
// console.log(getFirst([]))

interface ApiResponse<T> {
  data: T;
  message: string;
}
let reponseOrder :ApiResponse<Order>={
    data:pendingOrder ,
message:"Api order responded"
}
let responceProduct:ApiResponse<Product>={
    data:product,
    message:"Api product responded"
}
// let reponseOrder :ApiResponse<Order>={
//     data:"Good" ,
//     //type string is not assignable to type order
// message:"Api order responded"
// }



// ============================================================
// Part 7 - Utility Types
// ============================================================

type newProductType=Omit<Product,"id">;
let newProduct:newProductType={
name:"TV",
price:1000,
costPrice:500

}

console.log(newProduct)
type ProductPreviewType=Pick<Product,"id"|"name">
let ProductPreview:ProductPreviewType={

    id:"101",
    name:"TV"

}


console.log(ProductPreview)
type ProductUpdateType =Partial<Omit<Product, "id">> & Readonly<Pick<Product, "id">>;
let ProductUpdate:ProductUpdateType={
id:"100"

}

console.log(ProductUpdate)
type PublicProductType=Omit<Product,"costPrice">;
let PublicProduct:PublicProductType={
     id:"191",
name:"TV",
price:1000,
}



console.log(PublicProduct)

function createProduct(input: newProductType): Product{
  let neProduct={
    ...input,
    id:Math.floor(Math.random()).toString()
  }
  return neProduct;

}
let re1=createProduct(newProduct);
console.log(re1)
function updateProduct(product: Product, changes: ProductUpdateType): Product{
let updatedd={
    ...product,
    ...changes,
    

}


return updatedd;
}
console.log(product)
let returned =updateProduct(product, { id:product.id ,price: 2000 });
console.log(returned);


function toPublicProduct(product: Product): PublicProductType {
  let publicProduct = {
    id: product.id,
    name: product.name,
    price: product.price
  };

  return publicProduct;
} 
let resssult=toPublicProduct(product)
// console.log(resssult.costPrice)
//property costPrice doesn't exsist on type 'PublicProductType';
