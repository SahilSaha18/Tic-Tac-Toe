let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let msg = document.querySelector("#winner-msg");
let turnO = true;
const winpattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();
    });
});
const checkWinner = () => {
    for (let pattern of winpattern) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                
                msg.innerText = `🎉 Winner is ${pos1Val}`;
                disableAllBoxes();
            }
        }
    }
};
const disableAllBoxes = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};
resetbtn.addEventListener("click", () => {
    turnO = true;
    msg.innerText = "";
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
});