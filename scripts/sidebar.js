

const dropdown = document.getElementById("cartDropdown");


async function load(){
  const shops = await Getshops();  // wait for data
  display(shops);                  // now it's an array
  if(sessionStorage.getItem("clienttoken") !=null){
    sidebarforclient();
  }else if( sessionStorage.getItem("shopownertoken") !=null){

  }else if(sessionStorage.getItem("deliverytoken") !=null){

  }
}

function sidebarforclient(){
    btnclientcarts=document.createElement("div")
    btnclientcarts.classList.add("sidebar_item");

    btnclientorders=document.createElement("div");
    btnclientorders.classList.add("sidebar_item");

    btnclientpayment=document.createElement("div");
    btnclientpayment.classList.add("sidebar_item");

    btnclientcarts.addEventListener("click",()=>window.location.href="carts.html");
    btnclientorders.addEventListener("click",()=>windows.location.href="orders.html");
    btnclientpayment.addEventListener("click",()=>windows.location.href="payments.html");
}

function sidebarforshopowner(){

  btnshop
}