var popuphead=document.querySelector(".popupouter-box");
var popupinside=document.querySelector(".popup-box");
var plusbutton=document.getElementById("plus-button");

plusbutton.addEventListener("click",function(){
popuphead.style.display="block"
popupinside.style.display="block"
})
var cancelbutton=document.getElementById("cancelbtn");
cancelbutton.addEventListener("click",function(event){
    event.preventDefault();
    popuphead.style.display="none";
popupinside.style.display="none";
})
var addbutton=document.getElementById("addbtn");
var containerg=document.querySelector(".container");
var titleinput=document.getElementById("booktitleinput");
var authorinput=document.getElementById("bookauthorinput");
var textareainput=document.getElementById("description");

addbutton.addEventListener("click",function(event){
    event.preventDefault();
    var div=document.createElement("div");
    div.setAttribute("class","incontainer");
    div.innerHTML = `<h2>${titleinput.value}</h2>
<h3 class="hiye">${authorinput.value}</h3>
<p>${textareainput.value}</p>
<button class="deletebtn" onclick="deleted(event)">Delete</button>`
  containerg.append(div);
  popuphead.style.display="none";
  popupinside.style.display="none";
})
function deleted(event){
  event.target.parentElement.remove();
}