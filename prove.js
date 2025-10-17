function sprawdz() {
    let pass = document.getElementById("haslo").value;
    let wynik = 'slabe';


    if (pass.length > 17) {
        for (let i = 0; i < pass.length; i++) {
            if (parseInt(pass[i])) {
                if (pass[i] === 'A' || pass[i] === 'B' || pass[i] === 'C' || pass[i] === 'D' || pass[i] === 'E' || pass[i] === 'F' || pass[i] === 'G' || pass[i] === 'H' || pass[i] === 'I' || pass[i] === 'J' || pass[i] === 'K' || pass[i] === 'L' || pass[i] === 'M' || pass[i] === 'N' || pass[i] === 'O' || pass[i] === 'P' || pass[i] === 'Q' || pass[i] === 'R' || pass[i] === 'S' || pass[i] === 'T' || pass[i] === 'U' || pass[i] === 'V' || pass[i] === 'W' || pass[i] === 'X' || pass[i] === 'Y' || pass[i] === 'Z') {
                    if (pass[i] === '!' || pass[i] === '@' || pass[i] === '#' || pass[i] === '$' || pass[i] === '%' || pass[i] === '^' || pass[i] === '&' || pass[i] === '*' || pass[i] === '(' || pass[i] === ')' || pass[i] === '-' || pass[i] === '+') {
                        wynik = 'bardzo dobre';
                    }
                    wynik = 'bardzo dobre';
                }
                wynik = 'bardzo dobre';
            }
            wynik = 'bardzo dobre';
        }
    } else if (pass.length >= 10 && pass.length <= 17) {
        for (let i = 0; i < pass.length; i++) {
            if (parseInt(pass[i])) {
                wynik = 'dobre';
            }
        }
    }
    if (pass.length > 5 && pass.length <= 9) {
        wynik = "srednie";
    } 

    document.getElementById("wynik1").innerHTML = wynik;
}

let b = document.getElementById('button1');
b.addEventListener('click', sprawdz);
