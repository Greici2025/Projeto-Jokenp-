
const result = document.querySelector('.result')
const humanScore = document.querySelector('#human-score')
const machineScore = document.querySelector('#machine-score')

let humanScoreNumber = 0
let machineScoreNumber = 0


const playHuman = (humanChoice) => {

    playTheGame(humanChoice, playMachine())

}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors', 'lizer', 'Spock']
    const randomNumber = Math.floor(Math.random() * 5)

    console.log(randomNumber)

    return choices[randomNumber]
}

const playTheGame = (human, machine) => {

    console.log('Humano:' + human + 'Maquina:' + machine)

    if (human === machine) {
        result.innerHTML = "Deu empate"

    } else if(
        (human === 'paper' && machine === 'rock') ||
        (human === 'paper' && machine === 'Spock') ||
        (human === 'rock' && machine === 'scissors') ||
        (human === 'rock' && machine === 'lizer') ||
        (human === 'scissors' && machine === 'paper') ||
        (human === 'scissors' && machine === 'lizer') ||
        (human === 'lizer' && machine === 'Spock') ||
        (human === 'lizer' && machine === 'paper') ||
        (human === 'Spock' && machine === 'scissors') ||
        (human === 'Spock' && machine === 'rock'))

    {
        humanScoreNumber++
        humanScore.innerHTML = humanScoreNumber
        result.innerHTML = "Você ganhou!!!"
    } else {
        machineScoreNumber++
        machineScore.innerHTML = machineScoreNumber
        result.innerHTML = "Você perdeu!"
    }
}
