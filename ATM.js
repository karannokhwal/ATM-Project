if(localStorage.getItem("lock") == null){
    localStorage.setItem("lock","1234");
}
let pass=localStorage.getItem("lock")

function login() {


    let input=document.getElementById("input")
    let manu=document.getElementById("manu")
    let pin =document.getElementById("pin").value;
    let msg =document.getElementById("msg")

    if(pin===""){
        msg.innerHTML="plese enter the pin"
        msg.style.color="red"
    }


     else if(pin==pass){
        msg.style.color="green"
    msg.innerHTML="login successfull"
    input.style.display="none"
    manu.style.display="block"
    }

   
    else{
        msg.style.color="red"
        msg.innerHTML="worng passward"
    }
    
}
let blc=10000;
let =statment=[]
function balance(){
    let value=document.getElementById("show")
    value.innerHTML=(blc)
}

function diposit(){
    let input=document.getElementById("dps")
    let show =document.getElementById("show")
    let amount=Number(input.value)
    blc=blc+amount  

    statment.push("diposit:="+amount)
    show.innerHTML=blc
input.value=""
  input.focus(); 
}


function withrol(){
    let input=document.getElementById("dps")
    let show=document.getElementById("show")
    let amount=Number(input.value)
    blc=blc-amount
    statment.push("withrol:="+amount)
    show.innerHTML=blc
    input.focus();
    console.log("karan");
    

}

function mini(){
    console.log("data");
    let now = new Date();
    let box=document.getElementById("statmentbox")
    box.style.display="block"

    let view=document.getElementById("data")
    view.innerHTML=statment.join("<br>")
    document.getElementById("balance").innerHTML=`your balance ${blc}`;
    document.getElementById("date").innerHTML =
now.toLocaleDateString("en-IN");

document.getElementById("time").innerHTML =
now.toLocaleTimeString("en-IN");
box.focus()
    
}

function pinchange(){


 let second= document.getElementById("manu")
 let pass=document.getElementById("pass")

    second.style.display = "none"; 
    pass.style.display = "block";  


    
}


function back() {
    document.getElementById("pass").style.display = "none";
    document.getElementById("manu").style.display = "block";
    document.getElementById("manu").style.display = "none";
    document.getElementById("input").style.display = "block";


}

function chagepass(){
    let one= document.getElementById("one")
    let two= document.getElementById("two")
    let pinmsg=document.getElementById("pinmsg")
      if (one.value == "" ) {
        pinmsg.innerHTML = "Please enter old PIN";
        one.focus();
    
        return;
    }
   
    
    if (two.value=="") {
        pinmsg.innerHTML = "Please enter new PIN";
 two.focus()
       return; 
    } 

    if (pass!=one.value) {

        pinmsg.innerHTML="old passward is worng"
        pinmsg.style.color="red";

        
    }
    
    else {
        pinmsg.innerHTML="passward change successfuly"
        pinmsg.style.color="green"
        
    }
    pass=(two.value)

    one.value=""
    two.value=""
}