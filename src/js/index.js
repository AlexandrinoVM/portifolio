const title = document.getElementById("projects_title") 
const content = document.getElementById("projects_content")

title.addEventListener("click",()=>{
    if(content.style.display === "none" || content.style.display === ''){
        content.style.display = "block"
    }else{
        content.style.display = "none"
    }
   console.log("aaaaaaaaaaaaa") 
})
