const product ={
    id: 1,
    name: "iphone",
    price: 120000
}

 console.log(product)

 const cartItem ={
     ...product,
     qty:2,
     total(){
         return this.price*this.qty
     }
 }
 console.log(cartItem.total())


const {name, price} = cartItem
console.log(name, price) 

Object.freeze(cartItem)
cartItem.qty = 5
console.log(cartItem.qty)
