const  questionDisplay = document.getElementById('question');
const  TriesDisplay = document.getElementById('tries');
const  winsDisplay = document.getElementById('wins');
const  lossesDisplay = document.getElementById('losses');
const  inputs = document.getElementById('input1');
const  startBtn = document.getElementById('start');
const  submitBtn = document.getElementById('submit');
const  skipBtn = document.getElementById('skip');
const  resetBtn = document.getElementById('reset');


let words = ["apple","banana","orange","grape","cherry",
"lemon","strawberry","pineapple","peach",
"watermelon","house","garden","window","table","chair",
"school","teacher","student","book","pencil","river",
"mountain","forest","ocean","desert","island","country",
"city","village","road","car","train","airplane","bicycle",
"flower","tree","cloud","rain","sunshine","shadow","dream",
"music","dance","friend","family","love","happy","smile",
"morning","night","travel","holiday","winter","summer",
"spring","autumn","animal","tiger","elephant","lion",
"monkey","bird","fish","dog","cat","horse"];


let tries=0
let wins=0
let losses=0;
let started=false;
let word;
let scrambled;


//-------------------------------------------------------

startBtn.addEventListener('click',()=>{
    if(!started){
    word=giveWord();
    scrambled=scrambleWordandShow(word)
    started=true;

    questionDisplay.innerText=scrambled;
    }
})

//-------------------------------------------------------


//-------------------------------------------------------

submitBtn.addEventListener('click',()=>{
    const userInput=inputs.value.trim();

    if(word===userInput && started){
        wins+=1;
        winsDisplay.innerText=wins;
        tries=0;
        TriesDisplay.innerText=tries
        word=giveWord();
        scrambled=scrambleWordandShow(word)
        questionDisplay.innerText=scrambled;
        inputs.value = ''; 
    }else if(tries===5){
        losses+=1;
        lossesDisplay.innerText=losses;
        tries=0;
        TriesDisplay.innerText=tries
        word=giveWord();
        scrambled=scrambleWordandShow(word)
        questionDisplay.innerText=scrambled;
    }else if(started){
        tries+=1;
        TriesDisplay.innerText=tries
    }
})

//-------------------------------------------------------


//-------------------------------------------------------
skipBtn.addEventListener('click',()=>{
       if(started){
        losses+=1;
        lossesDisplay.innerText=losses;
        tries=0;
        TriesDisplay.innerText=tries
        word=giveWord();
        scrambled=scrambleWordandShow(word)
        questionDisplay.innerText=scrambled;
        inputs.value = '';
       }
})

//-------------------------------------------------------

inputs.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' && started) {
        submitBtn.click(); 
    }
});

//-------------------------------------------------------

resetBtn.addEventListener("click",()=>{
    words = ["apple","banana","orange","grape","cherry",
        "lemon","strawberry","pineapple","peach",
        "watermelon","house","garden","window","table","chair",
        "school","teacher","student","book","pencil","river",
        "mountain","forest","ocean","desert","island","country",
        "city","village","road","car","train","airplane","bicycle",
        "flower","tree","cloud","rain","sunshine","shadow","dream",
        "music","dance","friend","family","love","happy","smile",
        "morning","night","travel","holiday","winter","summer",
        "spring","autumn","animal","tiger","elephant","lion",
        "monkey","bird","fish","dog","cat","horse"];
    wins=0
    winsDisplay.innerText=wins
    losses=0
    lossesDisplay.innerText=losses;
    tries=0;
    TriesDisplay.innerText=tries
    word=''
    questionDisplay.innerText='';
    started=false;
    inputs.value=''
})
//-------------------------------------------------------


//-------------------------------------------------------

function giveWord(){
    if(words.length === 0) {
        alert("No more words! Game over!");
        return ""; // or handle this case
    }
    const randomIndex =Math.floor(Math.random()*words.length);
    const word=words[randomIndex];
    words.splice(randomIndex,1)
    return word;
}
//---------------------------------------------------------


//---------------------------------------------------------

function scrambleWordandShow(giveWord){
    let scrambled='';
    let array=giveWord.split('');

    for(let i=0;i<giveWord.length;i++){
       let rand=Math.floor(Math.random()*array.length);
       scrambled+=array[rand]
       array.splice(rand,1)
    }    

    return scrambled;
}

//------------------------------------------------------



console.log('hi')