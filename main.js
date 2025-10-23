let age = 25
let name = "Alice"
let isStudent = true
console.log("Âge :", age)
console.log("Nom :", name)
console.log("Étudiant :", isStudent)

let x = 5
let y = 10
console.log("Addition :", x + y)
console.log("Soustraction :", x - y)
console.log("Multiplication :", x * y)
console.log("Division :", x / y)
console.log("x == y :", x == y)
console.log("x === y :", x === y)
console.log("x > y :", x > y)
console.log("x < y :", x < y)
console.log("x >= y :", x >= y)

if (age >= 18) {
    console.log("Majeur")
} else {
    console.log("Mineur")
}

for (let i = 1; i <= 10; i++) {
    console.log(i)
}

let fruits = ["pomme", "banane", "orange"]
let i = 0
while (i < fruits.length) {
    console.log(fruits[i])
    i++
}

function addition(a, b) {
    return a + b
}
console.log("Addition fonction :", addition(3, 7))

let multiply = (a, b) => a * b
console.log("Multiplication fonction fléchée :", multiply(4, 6))

let div = document.querySelector("#maDiv")
let bouton = document.querySelector("#monBouton")

div.innerText = "Nouveau texte"

let p = document.createElement("p")
p.innerText = "Paragraphe ajouté"
div.appendChild(p)

let newButton = document.createElement("button")
newButton.innerText = "Nouveau bouton"
document.body.appendChild(newButton)
newButton.addEventListener("click", function() {
    console.log("Nouveau bouton cliqué !")
})

bouton.addEventListener("click", function() {
    div.innerText = "Le texte a changé !"
})

let styleButton = document.createElement("button")
styleButton.innerText = "Changer style"
document.body.appendChild(styleButton)
styleButton.addEventListener("click", function() {
    div.style.backgroundColor = "lightblue"
    div.style.fontSize = "20px"
})
