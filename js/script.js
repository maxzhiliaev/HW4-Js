const firstText = "Lorem ipsum"
const secondText = ""

if (firstText !== "" && secondText !== "") {
    console.log('Обидва поля заповнені')
} else {
    console.log('Не всі поля заповнені')
}

const number1 = 123
const number2 = 456
const sum = number1 + number2
if (sum > 10 ) {
    console.log("Сума більша за 10")
} else {
    console.log("Сума менша або дорівнює 10")
}

const textJs = "I love JavaScript"
console.log(textJs.includes('JavaScript'))

if (textJs.includes('JavaScript')) {
    console.log("Текст містить слово JavaScript")
} else {
    console.log("Текст не містить слово JavaScript")
}

const storageNumber = 15
if (storageNumber > 10 && storageNumber < 20) {
console.log("Число входить в діапазон від 10 до 20")
} else {
    console.log("Число не входить в діапазон від 10 до 20")
}

const myName = "Max"
const email = "example123@gmail.com"
const password = "123456"

const isMyNameValid = myName.length >= 3
const isEmailValid = email.includes('@') && email.indexOf('.') > email.indexOf('@')
const isPasswordValid = password.length >= 6

if (isMyNameValid && isEmailValid && isPasswordValid) {
    console.log("Перенаправлення на іншу сторінку")
} else {
    console.log("Помилка: неправильне заповнення")
}

