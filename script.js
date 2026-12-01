let cats = [
    "tabby",
    "lulu",
    "kitty",
    "minnow"
]

console.log(cats[cats.length-1]);

let catIndex = 0;

function nextCat(){
    // catIndex = catIndex + 1;
    catIndex++;

        if(catIndex == 4){
           catIndex = 0;
    }
    output.textContent = cats [catIndex];

}

function prevCat(){
    // catIndex = catIndex-1;
    catIndex--;
        
        if (catIndex < 0) {
            catIndex = cats.length - 1;

}
    output.textContent = cats [catIndex];
}