input.onButtonPressed(Button.A, function () {
    A += 1
    basic.showString("" + (A))
    basic.showNumber(A)
})
input.onGesture(Gesture.Shake, function () {
    Suma = A + B
    Resta = A - B
    Multiplicación = A * B
    basic.showString("" + (A + B))
    basic.showNumber(Suma)
    basic.showString("" + (A - B))
    basic.showNumber(Resta)
    basic.showString("" + (A * B))
    basic.showNumber(Multiplicación)
})
input.onButtonPressed(Button.AB, function () {
    A = 0
    B = 0
    basic.showString("Reinicio")
})
input.onButtonPressed(Button.B, function () {
    B += 1
    basic.showString("" + (B))
    basic.showNumber(B)
})
let Multiplicación = 0
let Resta = 0
let Suma = 0
let B = 0
let A = 0
A = 0
B = 0
basic.showString("" + (A))
