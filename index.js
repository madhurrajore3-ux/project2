const tictac = document.querySelector('.tictac')
const boxes= document.querySelectorAll('.box')
const h1= document.getElementsByTagName('h1')
const rstbtn= document.getElementById('rstbtn')

let currentPlayer = 'X'
let count = 0

let winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
]

function StartGame (e) {

if(e.target.className !== "tictac") {
    if(e.target.innerText === '') {
        e.target.innerText = currentPlayer
        count++
        winner();
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X'
    } else {
        alert("Cell already occupied!")
    }
    if(count === 9) 
      h1[0].innerText = `Match Draw!`
  }  

}

tictac.addEventListener('click', StartGame)
function winner() {
  winningCombinations.forEach((item) => {
    let index0 = item[0]
    let index1 = item[1]
    let index2 = item[2]

    let val0 = boxes[index0].innerText
    let val1 = boxes[index1].innerText
    let val2 = boxes[index2].innerText

    if(val0 !== '' && val1 !== '' && val2 !== '') {
      if(val0 === val1 && val1 === val2) {

        boxes[index0].classList.add('win')
        boxes[index1].classList.add('win')
        boxes[index2].classList.add('win')
        count = 0
          h1[0].innerText = `Player ${val0} Wins!`
          tictac.removeEventListener('click', StartGame)
      }
    }
  }) 
}

rstbtn.addEventListener('dblclick', () => {
  currentPlayer = 'X'
  h1[0].innerText = 'Tic Tac Toe'
  boxes.forEach(item => {
    item.classList.remove('win')
    item.innerText = ''
  })
  tictac.addEventListener('click', StartGame)
})