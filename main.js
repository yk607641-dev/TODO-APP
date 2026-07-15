let input = document.querySelector('.input');
let addbtn = document.querySelector('.addbtn');
let inputvalue = document.querySelector("#Inputvalue")
let listdad = document.querySelector('.listdad');
let clear = document.querySelector('.clear');
// let list = document.querySelector('.list')

// console.log(value)
 addbtn.addEventListener("click",()=>{

    
let value = inputvalue.value;
    if(value.trim()==""){
      alert("PLEASE ENTER A TASK")
      return;
    }
 
    // console.log(value)
    let newLi = document.createElement("li");
     newLi.innerText = value;
    listdad.appendChild(newLi);
  
let box = document.createElement("input");
box.type = "checkbox";

newLi.appendChild(box);
     inputvalue.value =""
    let Delete = document.createElement('button')
    newLi.appendChild(Delete);
    Delete.innerText="DELETE"
     Delete.addEventListener("click",()=>{
    newLi.remove()
     
   
  
  
 })

 })

 clear.addEventListener("click",()=>{
    listdad.innerHTML = ""
 })
  

