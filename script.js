const cards = document.querySelectorAll(".card")
document.querySelector(".X").style.backgroundColor = 'teal'
const reset = document.querySelector(".reset")

let turn = 'X'
let Count = 0
let win = false

cards.forEach((card, index) => {
    card.onclick = () => {
        if (card.innerHTML.trim() === '' && !win) {
            card.innerHTML = `<span class='sp'>${turn}</span>`
            Count++
            checkwin()
            if (!win) {
                ChangeTurn()
                draw()
            }
        }
    }
})

const winConditions = [
    [0, 3, 6],[1, 4, 7],[2, 5, 8],
    [0, 1, 2],[3, 4, 5],[6, 7, 8],
    [0, 4, 8],[2, 4, 6]
]

const checkwin = () => {
    for (let [a, b, c] of winConditions) {
        let v1 = cards[a].innerHTML;
        let v2 = cards[b].innerHTML;
        let v3 = cards[c].innerHTML;
        if (v1 && v1 === v2 && v1 === v3) {
            win = true
            setTimeout(() => {
                alert(`${turn} Wins!`)
            }, 300);
            
                cards[a].style.backgroundColor = 'aqua'
                cards[b].style.backgroundColor = 'aqua'
                cards[c].style.backgroundColor = 'aqua'
            
        }
    }
}

const ChangeTurn = () => {
    if (turn === 'X') {
        turn = 'O'
        document.querySelector(".O").style.backgroundColor = 'teal'
        document.querySelector(".X").style.backgroundColor = 'inherit'
    } else {
        turn = "X"
        document.querySelector(".X").style.backgroundColor = 'teal'
        document.querySelector(".O").style.backgroundColor = 'inherit'
    }
}

const draw = () => {
    if (Count === 9 && !win) {
        alert("Draw!")
    }
}

reset.onclick = () => location.reload()
