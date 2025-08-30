 const shopscontainer=document.getElementById("shopscontainer");
const searchbyshopname=document.getElementById("searchbyname");
const searchbyshoptype=document.getElementById("searchbytype");

const btnregisterclient=document.getElementById("btnregisterclient");
const btnregistershopowner=document.getElementById("btnregistershopowner");
const btnregisterdeliveryperson=document.getElementById("btnregisterdeliveryperson");
const btnregisterdeliveryagent=document.getElementById("btnregisterdeliveryagent");

const btnloginclient=document.getElementById("btnloginclient");
const btnloginshopowner=document.getElementById("btnloginshopowner");
const btnlogindeliveryperson=document.getElementById("btnlogindeliveryperson");
const btnlogindeliveryagent=document.getElementById("btnlogindeliveryagent");

btnsregister=[btnregisterclient,btnregistershopowner,btnregisterdeliveryperson,btnregisterdeliveryagent]
btnlogin=[btnloginclient,btnloginshopowner,btnlogindeliveryperson,btnlogindeliveryagent]

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
function handleregisterbtn(e){
  sessionStorage.removeItem("registerrole");
  sessionStorage.removeItem("loginrole");
   if(e.target==btnregisterclient){
    sessionStorage.setItem("registerrole","client");
   }else if(e.target==btnregistershopowner){
    sessionStorage.setItem("registerrole","shopowner");  
   }else if(e.target==btnregisterdeliveryperson){
    sessionStorage.setItem("registerrole","deliveryperson");
   }else if(e.target==btnregisterdeliveryagent){
    sessionStorage.setItem("registerrole","deliveryagent");
   }
       window.location.assign("RegisterLoginPage.html");
}
function handleloginbtn(e){
  sessionStorage.removeItem("registerrole");
  sessionStorage.removeItem("loginrole");
  if(e.target==btnloginclient){
    sessionStorage.setItem("loginrole","client");
  }else if(e.target==btnloginshopowner){
    sessionStorage.setItem("loginrole","shopowner");
  }else if(e.target==btnlogindeliveryperson){
    sessionStorage.setItem("loginrole","deliveryperson");
  }else if(e.target==btnlogindeliveryagent){
    sessionStorage.setItem("loginrole","deliveryagent");
  }
     window.location.assign("RegisterLoginPage.html");
}





// let carts = {
//   "shop1": [
//     { id: 101, name: "Apple", price: 2.5, quantity: 3 },
//     { id: 102, name: "Banana", price: 1.2, quantity: 5 }
//   ],
//   "shop2": [
//     { id: 201, name: "T-shirt", price: 15, quantity: 2 }
//   ]
// };

// // Save to sessionStorage
// sessionStorage.setItem("carts", JSON.stringify(carts));

// // Get back
// let savedCarts = JSON.parse(sessionStorage.getItem("carts")) || {};



function addToCart(shopId, item) {
  let carts = JSON.parse(sessionStorage.getItem("carts")) || {};

  if (!carts[shopId]) {
    carts[shopId] = [];
  }

  // Check if item exists → update quantity
  let existing = carts[shopId].find(i => i.id === item.id);
  if (existing) {
    existing.quantity += item.quantity;
  } else {
    carts[shopId].push(item);
  }

  sessionStorage.setItem("carts", JSON.stringify(carts));
}
btnsregister.forEach(btn=>{
  btn.addEventListener("click",handleregisterbtn)
})
btnlogin.forEach(btn=>{
  btn.addEventListener("click",handleloginbtn)
})