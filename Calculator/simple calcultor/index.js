var a = 20
var b = 10
cosole.log("a = ",a)
console.log("b = ",b)
operator ="+"
if(operator== "+"){
    console.log("addition = ",a+b)
    operator = "-"
}
else{
    console.log("choose another operator")
}
if(operator== "-"){
    operator = "*"
    console.log("subtraction = ",a-b)
}
else{
    console.log("choose another operator")
}
if(operator== "*"){
    operator = "/"
    console.log("multiplication = ",a*b)
}
else{
    console.log("choose another operator")
}
if(operator== "/"){
    console.log("division = ",a/b)
}
else{
    console.log("choose another operator")
}