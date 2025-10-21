let nome = "Caio o Destruidor"
let exp = 3500

switch (true){
    case (exp <= 1000):
    console.log("O Herói de nome " + nome + " está no nivel de Ferro")
    break
    case (exp <= 2000):
    console.log("O Herói de nome " + nome + " está no nivel de Bronze")
    break
    case (exp <= 5000):
    console.log("O Herói de nome " + nome + " está no nivel de Prata")
    break
    case (exp <= 7000):
    console.log("O Herói de nome " + nome + " está no nivel de Ouro")
    break
    case (exp <= 8000):
    console.log("O Herói de nome " + nome + " está no nivel de Platina")
    break
    case (exp <= 9000):
    console.log("O Herói de nome " + nome + " está no nivel de Ascendente")
    break
    case (exp <= 10000):
    console.log("O Herói de nome " + nome + " está no nivel de Imortal")
    break
    default:
    console.log("O Herói de nome " + nome + " está no nivel de Radiante")
}