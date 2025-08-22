const showMore= document.getElementById("show-more-btn");
const showmoretext= document.getElementById("show-more");

showMore.addEventListener("click",(e)=>{
    showmoretext.classList.toggle("add-text");
})