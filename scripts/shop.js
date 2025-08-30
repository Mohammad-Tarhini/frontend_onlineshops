const shops=document.getElementById("shops");
const products=document.getElementById("products");

const carts=document.getElementById("carts");
const sidebar=document.getElementById("sidebar");
let btncarts=document.getElementById("btncarts");
let btnorders=document.getElementById("btnorders");
let btnpayment=document.getElementById("btnpayment");

const shopscontainer=document.getElementById("shopscontainer");
const searchbyname=document.getElementById("searchbyname");
const searchbytype=document.getElementById("searchbytype");
const searchbycategory=document.getElementById("searchbycategory");

const btnregisterclient=document.getElementById("btnregisterclient");
const btnregistershopowner=document.getElementById("btnregistershopowner");
const btnregisterdeliveryperson=document.getElementById("btnregisterdeliveryperson");
const btnregisterdeliveryagent=document.getElementById("btnregisterdeliveryagent");

const btnloginclient=document.getElementById("btnloginclient");
const btnloginshopowner=document.getElementById("btnloginshopowner");
const btnlogindeliveryperson=document.getElementById("btnlogindeliveryperson");
const btnlogindeliveryagent=document.getElementById("btnlogindeliveryagent");

const btnsregister=[btnregisterclient,btnregistershopowner,btnregisterdeliveryperson,btnregisterdeliveryagent]
const btnlogin=[btnloginclient,btnloginshopowner,btnlogindeliveryperson,btnlogindeliveryagent]


const dicbtnshopcart={}



//************ */
let currentPage=1;
let loading=false;
let url;
let isloadshop=true;

//****functions */
async function Getshoporproduct(pagenb = 1, limit = 10, shopidtoloadproduct = 0) {
  loading = true;
  let url = "";

  if (isloadshop) {
    url = `https://localhost:44364/api/shop/Getshops?limit=${limit}&pagenb=${pagenb}`;
    if (searchbyname.value.trim() !== "") {
      let txtsearchbyshopname = searchbyname.value.trim().toLowerCase();
      url += `&searchbyshopname=${encodeURIComponent(txtsearchbyshopname)}`;
    }
    if (searchbytype.value.trim() !== "") {
      let txtsearchbyshoptype = searchbytype.value.trim().toLowerCase();
      url += `&searchbyshoptype=${encodeURIComponent(txtsearchbyshoptype)}`;
    }
  } else {
    url = `https://localhost:44364/api/product/getproducts?limit=${limit}&page=${pagenb}`;
    if (shopidtoloadproduct != 0) {
      url += `&shopid=${shopidtoloadproduct}`;
    } else {
      if (searchbyname.value.trim() !== "") {
        let txtsearchbyproductname = searchbyname.value.trim().toLowerCase();
        url += `&searchbyproductname=${encodeURIComponent(txtsearchbyproductname)}`;
      }
      if (searchbytype.value.trim() !== "") {
        let txtsearchbyshoptype = searchbytype.value.trim().toLowerCase();
        url += `&searchbyshoptype=${encodeURIComponent(txtsearchbyshoptype)}`;
      }
    }
  }

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error status: ${response.status}`);
    }

    const data = await response.json();

    // Ensure we always return an array
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error loading products:", error);
    return []; // return empty array on error
  } finally {
    loading = false;
  }
}

function display(shopsorproducts,clear=false) {
  //  if (!Array.isArray(shopsorproducts) || shopsorproducts.length === 0) {
  //    console.warn("No data to display or data is not an array:", shopsorproducts);
  //    return;
  //  }
  if (clear) shopscontainer.innerHTML = "";

  shopsorproducts.forEach(shoporproduct => {
    const tile = document.createElement("div");
    tile.classList.add("shop_tile");

    let iner = `
      <img src="${shoporproduct.url || 'https://via.placeholder.com/200'}" alt="${shoporproduct.Name}">
      <h3>${shoporproduct.Name}</h3>
      <p>${shoporproduct.Description || 'No description available'}</p>
    `;

    if (!isloadshop) {
      iner += `<div id="addtocartbutton">Add to cart</div>`;
    }

    tile.innerHTML = iner;
    shopscontainer.appendChild(tile);
  });
}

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
async function handleclickshops(){
  if(!isloadshop){
    isloadshop=true;
  searchbycategory.classList.add("hidden");
  searchbyname.placeholder ="search by shop name";
  searchbytype.placeholder ="search by shop type";
  let shops=await Getshoporproduct();
  display(shops,true);
  }
}
async function handleclickproduct(){
  if(isloadshop){
    isloadshop=false;
    searchbycategory.classList.remove("hidden");
    searchbyname.placeholder ="search product name";
    searchbytype.placeholder ="search  product type ";
      shopscontainer.innerHTML = "";
    let products=await Getshoporproduct();
    display(products,true);
  }
}
async function load(){
    if(sessionStorage.getItem("clienttoken") || sessionStorage.getItem("shopownertoken") || sessionStorage.getItem("deliverytoken")){
      
        btncarts.classList.remove("hidden");
        btnorders.classList.remove("hidden");
        btnpayment.classList.remove("hidden");

        
    }
      else{
        sidebar.classList.add("hidden");
        btncarts.classList.add("hidden");
        btnorders.classList.add("hidden");
        btnpayment.classList.add("hidden");
       }
  const shops = await Getshoporproduct();  // wait for data
  display(shops,true);                  // now it's an array
}

function getcarts() {
  let mycarts = JSON.parse(sessionStorage.getItem("mycarts")) || {};

  for (let shopcart in mycarts) {
    if (!dicbtnshopcart[shopcart]) {
      let btnshopcart = document.createElement("div");
      btnshopcart.id = shopcart;
      btnshopcart.classList.add("sidebar_item");
      btnshopcart.textContent = shopcart;

      // add click to toggle items
      btnshopcart.addEventListener("click", (e) => {
        e.stopPropagation(); // don’t bubble up
        toggleCartItems(shopcart);
      });

      document.querySelector("#cartsContainer").appendChild(btnshopcart);
      dicbtnshopcart[shopcart] = btnshopcart;
    }
  }
}

function toggleCartItems(shopcart) {
  let cartDiv = dicbtnshopcart[shopcart];

  // if this cart is already open → close it
  if (openedCart === shopcart) {
    let itemsDiv = cartDiv.querySelector(".itemsContainer");
    if (itemsDiv) itemsDiv.remove();
    openedCart = null;
    return;
  }

  // close previously opened cart
  if (openedCart) {
    let prevCartDiv = dicbtnshopcart[openedCart];
    let prevItemsDiv = prevCartDiv.querySelector(".itemsContainer");
    if (prevItemsDiv) prevItemsDiv.remove();
  }

  // open new cart
  let mycarts = JSON.parse(sessionStorage.getItem("mycarts")) || {};
  let items = mycarts[shopcart];

  let itemsDiv = document.createElement("div");
  itemsDiv.classList.add("itemsContainer");

  items.forEach((item) => {
    let btnshopcartitem = document.createElement("div");
    btnshopcartitem.classList.add("sidebar_item");
    btnshopcartitem.innerHTML = `<h3>name: ${item.Name}, price: ${item.price}</h3>`;
    itemsDiv.appendChild(btnshopcartitem);})
  }
async function getorders(){
   const clienttoken=sessionStorage.getItem("clienttoken");
   const shopownertoken=sessionStorage.getItem("shopownertoken");
   let url;

   if(clienttoken !=null){
    url=`https://localhost:44364/`
   }
   else if(shopownertoken !=null){
    url=`https://localhost:44364/api/order/getordersforshop`;

   }
}

//****************** */
document.addEventListener("DOMContentLoaded",load);
shops.addEventListener("click",handleclickshops);
products.addEventListener("click",handleclickproduct);
btncarts.addEventListener("click",getcarts)


searchbyname.addEventListener("input",async ()=>{
 currentPage=1;
 shopscontainer.innerHTML="";
  const shops=await Getshoporproduct();
  display(shops,true);
})
searchbytype.addEventListener("input", async ()=>{
 currentPage=1;
 shopscontainer.innerHTML="";
  const shops=await Getshoporproduct();
  display(shops,true);
})


window.addEventListener("scroll", async () =>  {
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 100 && !loading) {
        loading=true
        currentPage++;
       const shops=await Getshoporproduct(currentPage);
       display(shops,false)
       loading=false
      }
    });

btnsregister.forEach(btn=>{
  btn.addEventListener("click",handleregisterbtn)
})
btnlogin.forEach(btn=>{
  btn.addEventListener("click",handleloginbtn)
})

// btncarts.addEventListener("click",()=>{
//   if(sessionStorage.getItem("clienttoken") || sessionStorage.getItem("shopownertoken") || sessionStorage.getItem("deliverytoken"))
//   window.location.href="carts.html"

// });
// btnorders.addEventListener("click",()=>{
//     if(sessionStorage.getItem("clienttoken") || sessionStorage.getItem("shopownertoken") || sessionStorage.getItem("deliverytoken"))
//   window.location.href="orders.html"});
// btnpayment.addEventListener("click",()=>{
//     if(sessionStorage.getItem("clienttoken") || sessionStorage.getItem("shopownertoken") || sessionStorage.getItem("deliverytoken"))
//   window.location.href="payment.html"});