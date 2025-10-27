const input1 = document.getElementById('perviu')
const input2 = document.getElementById('vtorou')
const knopka = document.getElementById('knopka')
const output = document.getElementById('vivod')
knopka.addEventListener('click', (e) => {

    e.preventDefault()
    const chislo1 = Number(input1.value)
    const chislo2 = Number(input2.value)
    let vivod = ''
    if (isNaN(chislo1) && isNaN(chislo2)) {
        vivod = 'Ошибки в обоих полях'
    }

    if (isNaN(chislo1) && !isNaN(chislo2)) {
        vivod = 'Ошибка в 1 значении'
    }

    if (!isNaN(chislo1) && isNaN(chislo2)) {
        vivod = 'Ошибка во 2 значении'
    }
    if (!isNaN(chislo1) && !isNaN(chislo2)) {
        vivod = `Результат = ${chislo1 + chislo2}`
    }
    output.innerText = vivod
})