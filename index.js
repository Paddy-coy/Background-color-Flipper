const green = document.querySelector(".green")
const red = document.querySelector(".red")
const blue = document.querySelector(".blue")

const body = document.body


green.addEventListener("click",() => {

body.classList.add("bg-color1")

})



red.addEventListener("click",() => {

body.classList.add("bg-color2")

})



blue.addEventListener("click",() => {

body.classList.add("bg-color3")



})

const randomColor = document.querySelector(".random-bg-color")



const randomColors = new Set()
  .add("hsl(120, 80%, 50%)")
  .add("hsl(200, 70%, 60%)")
  .add("hsl(340, 90%, 55%)")
  .add("hsl(45, 85%, 65%)")
  .add("hsl(280, 75%, 50%)")
  .add("hsl(15, 95%, 55%)")
  .add("hsl(190, 65%, 60%)")
  .add("hsl(75, 80%, 50%)")
  .add("hsl(300, 70%, 55%)")
  .add("hsl(220, 85%, 65%)");

  const randomColorArr = Array.from(randomColors)

randomColor.addEventListener("click",() => {

body.style.backgroundColor = randomColorArr[Math.floor(Math.random() * randomColorArr.length)]


})
