//********** */
let registerrole;
let loginrole;
let requestBody;
let issuccess;
let message;


//const personalinfo=document.getElementById("")
const deliverproviderinfo=document.getElementById("deliverproviderinfo");
const registerclient=document.getElementById("registerclient");
const registershopowner=document.getElementById("registershopowner");
const registerdeliveryperson=document.getElementById("registerdeliveryperson");
const registerdeliveryagent=document.getElementById("registerdeliveryagent");
const txtlast_name=document.getElementById("txtLast_name");
const lbllast_name=document.getElementById("lbllast_name");
const lblfirstname=document.getElementById("lblfirstname");
const txtfirst_name=document.getElementById("txtfirst_name");
const title=document.getElementById("title");
const submitform=document.getElementById("submitform");

const loginclient=document.getElementById("loginclient");
const loginshopowner=document.getElementById("loginshopowner");
const logindeliveryperson=document.getElementById("logindeliveryperson");
const logindeliveryagent=document.getElementById("logindeliveryagent");
const userregister=[registerclient,registershopowner,registerdeliveryperson,registerdeliveryagent];
const userlogin=[loginclient,loginshopowner,logindeliveryperson,logindeliveryagent]


//********function*********** */
function addWorkHour() {
      const tbody = document.querySelector("#workHoursTable tbody");
      const row = document.createElement("tr");

      row.innerHTML = `
        <td><input type="text" placeholder="Monday" class="weekday"></td>
        <td><input type="time" class="openTime"></td>
        <td><input type="time" class="closeTime"></td>
        <td><button type="button" onclick="this.parentElement.parentElement.remove()">Delete</button></td>
      `;

      tbody.appendChild(row);
    }


function chooseregisteruser(e){
    sessionStorage.removeItem("registerrole")
    sessionStorage.removeItem("loginuser");
   
       if(e.target==registerclient ){
        
        sessionStorage.setItem("registerrole","client");
       }
       else if(e.target==registershopowner){
        sessionStorage.setItem("registerrole","shopowner");
       }
       else if(e.target==registerdeliveryperson){
        sessionStorage.setItem("registerrole","deliveryperson");

       }
       else if(e.target==registerdeliveryagent){
        sessionStorage.setItem("registerrole","deliveryagent");
       }

       load()
}
function chooseloginuser(e){

  e.preventDefault();
  sessionStorage.removeItem("registerrole");
  sessionStorage.removeItem("loginrole");
  if(e.target==loginclient){
    sessionStorage.setItem("loginrole","client");
  }
  else if(e.target==loginshopowner){
    sessionStorage.setItem("loginrole","shopowner");
  }
  else if(e.target==logindeliveryperson){
    sessionStorage.setItem("loginrole","deliveryperson");

  }
  else if(e.target==logindeliveryagent){
    sessionStorage.setItem("loginrole","deliveryagent");

  }
load();
}
function load(){
      registerrole = sessionStorage.getItem("registerrole");
      loginrole=sessionStorage.getItem("loginrole");
      txtfirst_name.classList.remove("hidden");
      lblfirstname.classList.remove("hidden");

      txtlast_name.classList.remove("hidden");
          lbllast_name.classList.remove("hidden");
          lblfirstname.textContent="first name";
          deliverproviderinfo.classList.add("hidden");

  if (registerrole == "client") {
    
    title.textContent="client registeration"
    txtlast_name.required=true
  } else if (registerrole == "shopowner") {
    
    title.textContent="shopowner registeration";
    txtlast_name.required=true

  } else if (registerrole == "deliveryperson") {
    deliverproviderinfo.classList.remove("hidden");

    title.textContent="delivery person registeration";
    txtlast_name.required=true

  } else if (registerrole == "deliveryagent") {
    deliverproviderinfo.classList.remove("hidden");
    txtlast_name.classList.add("hidden");
    lbllast_name.classList.add("hidden");
    lblfirstname.textContent="name";
    title.textContent="delivery agent registeration"
  }
   
   else if(loginrole=="client"){
    title.textContent="client login";


  }
  else if(loginrole=="shopowner"){
    title.textContent="shopowner login";

  }else if(loginrole=="deliveryperson"){
    title.textContent="delivery person login";
    lbllast_name.classList.add("hidden");
    txtlast_name.classList.add("hidden");
    lblfirstname.classList.add("hidden");
    txtfirst_name.classList.add("hidden");

  }else if(loginrole=="deliveryagent"){
  title.textContent="delivery agent login";
  lbllast_name.classList.add("hidden");
    txtlast_name.classList.add("hidden");
    lblfirstname.classList.add("hidden");
    txtfirst_name.classList.add("hidden");
  }
}

async function Takedateandposttoapi(e){
    e.preventDefault();

    const form=e.target;
    const personDto={
        first_name:form.first_name.value,
        last_name:form.last_name.value,
        email:form.email.value,
        password:form.password.value,
        phonenumber:form.phonenumber.value
    }
    if(registerrole=="deliveryagent"){

      const deliveryprovider={
        note_text:form.note_text.value,
        regionnames:getselectregions(),
        workHours:getSchedule(),
        provider_type:"Agent",
      }
      requestBody={
       name:form.first_name.value,
       phone_number:form.phonenumber.value,
       email:form.email.value,
       password:form.password.value,
       deliveryproviderdto:deliveryprovider

      }

      await postdatahelper("https://localhost:44364/api/delivery/adddeliveryagent",requestBody)
      

    }else if(registerrole=="client" || registerrole=="shopowner" ||registerrole=="deliveryperson"||loginrole=="client"||loginrole=="shopowner" ){
    
     if(registerrole=="client"){
        requestBody={
            personDto:personDto,
            role:registerrole
        }
       [issuccess,message]= await postdatahelper("https://localhost:44364/api/registeration/client",requestBody)
       console.log(message)

    }else if(registerrole=="shopowner"){
        requestBody={
            personDto:personDto,
            role:registerrole
        }
      await  postdatahelper("https://localhost:44364/api/registeration/shopowner",requestBody)
    }else if(registerrole=="deliveryperson"){

        const deliveryprovider={
            note_text:form.note_text.value,
            regionnames:getselectregions(),
            workHours:getSchedule(),
            provider_type:"Person",

        }
        requestBody={
          persondto:personDto,
          deliveryProviderDto:deliveryprovider

        }
      await  postdatahelper("https://localhost:44364/api/delivery/adddeliveryperson",requestBody)

    } else if( loginrole=="client"){
      
    
      [issuccess,message]=await postdatahelper("https://localhost:44364/api/Login/Client",personDto)
       if(issuccess){
        sessionStorage.setItem("clienttoken",message)
      }
      else{
        console.log(message)
      }


    }
    else if(loginrole=="shopowner"){
      
     [issuccess,message]=await postdatahelper("https://localhost:44364/api/Login/shopowner",personDto);
       if(issuccess){
        sessionStorage.setItem("shopownertoken",message)
      }
      else{
        console.log(message)
      }
    }}
    else if(loginrole=="deliveryperson" ||loginrole=="deliveryagent"){
    
       const loginDeliveryDto={
          email:form.email.value,
          phonenumber:form.phone_number.value,
          password:form.password.value,
          deliverytype:loginrole.slice(7)
        
      } 
      [issuccess,message]=await postdatahelper("https://localhost:44364/api/delivery/deliverylogin",loginDeliveryDto);
      if(issuccess){
        sessionStorage.setItem("deliverytoken",message)
      }
      else{
        console.log(message)
      }

    }

    if(issuccess)
      window.location.replace("ShopsPage.html");


  }
  
  
  
 

async function postdatahelper(url,requestBody){
    try{
     const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody)
    });

    if (response.ok) {
      const result = await response.json();
      alert("✅ Registered successfully: " + JSON.stringify(result));
     return [true,JSON.stringify(result)];
      
    } else {
      const error = await response.json();
      return[false,"❌ Registration failed: " + JSON.stringify(error)];
    }
  } catch (err) {
    console.error("Network error:", err);
    return[false,"⚠️ Could not reach server"];
  }
}
function getselectregions(){
    const regioncheckboxes=document.querySelectorAll('input[name="regions"]:checked')
    return Array.from(regioncheckboxes).map(cb =>cb.value);
}

function getSchedule() {
    let rows = document.querySelectorAll("#workHoursTable tr"); 
    let scheduleList = [];

    rows.forEach(row => {
      let weekday = row.querySelector(".weekday")?.value || "";
      let openTime = row.querySelector(".openTime")?.value || "";
      let closeTime = row.querySelector(".closeTime")?.value || "";

      // push as object
      scheduleList.push({
        weekday: weekday,
        open: openTime,
        close: closeTime
      });
    });
  return scheduleList
  }

//********event ******** */
document.addEventListener("DOMContentLoaded",load);
document.getElementById("deliveryForm").addEventListener("submit", Takedateandposttoapi);
userregister.forEach(user=>{
    user.addEventListener("click",chooseregisteruser)
})
userlogin.forEach(user=>{
  user.addEventListener("click",chooseloginuser)
})