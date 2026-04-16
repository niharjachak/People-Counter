

let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
console.log(countEl)


let count=0;

function increment(){
    count++;
    countEl.textContent=count;
}


function save(){
   

    let entries = count+" - "
    saveEl.textContent+= entries
    countEl.textContent=0
    count=0
    

}



console.log(count)

