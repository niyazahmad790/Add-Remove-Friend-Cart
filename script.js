 var istatus = document.querySelector("h5")

 var addfriend = document.querySelector("#friend")
 var remove = document.querySelector("#remove")
 
 addfriend.addEventListener("click",function(){
 istatus.innerText= "Following"
 istatus.style.color="#F5B027"
 
remove.addEventListener("click",function(){
istatus.innerText="Add Friend"
istatus.style.color="white"
})
 })

