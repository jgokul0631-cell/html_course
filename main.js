function drag(event){
// console.log(event)
event.preventDefault();
}

function drop(event){
    // console.log(event)
    let img=document.getElementById("box1")
    event.target.appendChild(img);

}

function allowdrag(event){
    console.log(event)
}
