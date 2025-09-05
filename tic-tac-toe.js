let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newbtn=document.querySelector("#new-btn");

let frndbtn=document.querySelector("#friend-mode");
let aibtn=document.querySelector("#ai-mode");

const modeSelect=document.getElementById("mode-select");

let msg=document.querySelector(".msg");
let win=document.querySelector("#win");
let clickSound=document.querySelector("#click-sound");
let winSound=document.querySelector("#win-sound");
let drawSound=document.querySelector("#drawSound");

let turnx=true; //player-x ,player-o
let count=0;
let vsAI=false;
const patterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const moveAI = () => {
    let emptyBoxes = Array.from(boxes).filter(box => box.innerText === "");
    if (emptyBoxes.length === 0) return;

    let randomBox = emptyBoxes[Math.floor(Math.random() * emptyBoxes.length)];
    randomBox.innerText = "O";
    randomBox.disabled = true;
    clickSound.play();
    turnx = true;
    count++;

    if (!checkWinner() && count === 9) {
        gameDraw();
    }
};


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText !== "") return; // ✅ prevent double move
        //clickSound.play();

        if (turnx) {
            clickSound.play();
            box.innerText = "X";
            box.disabled = true;
            turnx = false;
            count++;

            if (checkWinner()) return;

            if (vsAI && count < 9) {

                setTimeout(moveAI, 500);
            }
        } else {
            if (!vsAI) {
                clickSound.play();
                box.innerText = "O";
                box.disabled = true;
                turnx = true;
                count++;

                if (checkWinner()) return;
            }
        }

        if (count === 9 && !checkWinner()) {
            gameDraw();
        }
    });
});


const checkWinner=()=>{
    for(let val of patterns)
    {
       let b1=boxes[val[0]].innerText;
       let b2=boxes[val[1]].innerText;
       let b3=boxes[val[2]].innerText; 
    if(b1!="" && b2!="" && b3!="")
    {
        if(b1===b2 && b2===b3)
        {
            console.log("WINNER ",b1);
            showWinner(b1);
            return true;
        }
    }
    }
   return false;
};

const gameDraw=()=>{
    drawSound.play();  
    win.innerText=" Game was a Draw";
    msg.classList.remove("hide");
    disableBoxes();
    
};

const showWinner=(winner)=> {
    winSound.play();
    win.innerText=`WINNER IS ${winner}`;
    msg.classList.remove("hide");
    disableBoxes();

};


const resetGame=()=> {
     turnx=true;
     count=0;
     enableBoxes();
     msg.classList.add("hide");
     modeSelect.classList.remove("hide");
};

const disableBoxes =()=>{
    for(let box of boxes)
    {
        box.disabled=true;
    }
};

const enableBoxes=()=>{
    for(let box of boxes)
    {
        box.disabled=false;
        box.innerText="";
    }
};




resetbtn.addEventListener("click",resetGame);
newbtn.addEventListener("click",resetGame);

frndbtn.addEventListener("click",()=>{
    vsAI=false;
    modeSelect.classList.add("hide");
    alert("Mode:Play With FRIEND");

});

aibtn.addEventListener("click",()=>{
    vsAI=true;
    modeSelect.classList.add("hide");
    alert("Mode:Play With AI(you are X)");
});
