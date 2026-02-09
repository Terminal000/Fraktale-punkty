//generowanie tablicy z liczbnami pseudolosowymi
const l_Losowe = [];     //tabelka do krótej wsadzimy pseudolosowe wartości

const iloscIteracji = 10000;    //ilość iteracji

for (let i = 0; i <= iloscIteracji - 1; i++) {  //pętla wsadzająca do tabelki pseudolosowe wartości

  l_Losowe.push(Math.random())
}

//console.log(l_Losowe)

//zmienne wzoru

const X_f1_a = 0.85  //wartości wzoru
const X_f1_b = 0.04
//const Y_f1_c = 0
const X_f2_a = -0.15
const X_f2_b = 0.28
//const Y_f2_c = 0
const X_f3_a = 0.2
const X_f3_b = -0.26
//const Y_f3_c = 0
const X_f4_a = 0
const X_f4_b = 0
//const Y_f4_c = 0

const Y_f1_c = -0.04
const Y_f1_d = 0.85
const Y_f1_e = 1.6
const Y_f2_c = 0.26
const Y_f2_d = 0.24
const Y_f2_e = 0.44
const Y_f3_c = 0.23
const Y_f3_d = 0.22
const Y_f3_e = 1.6
const Y_f4_c = 0
const Y_f4_d = 0.16
const Y_f4_e = 0

//proporcje  przekształceń

const prop_f1 = 85;   //proporcje 
const prop_f2 = 7;
const prop_f3 = 7;
const prop_f4 = 1;

const p_f1_a = 0   //wzory na punkty
const p_f1_b = ((prop_f1) / 100)
const p_f2_a = ((prop_f1) / 100)
const p_f2_b = ((prop_f1 + prop_f2) / 100)
const p_f3_a = ((prop_f1 + prop_f2) / 100)
const p_f3_b = ((prop_f1 + prop_f2 + prop_f3) / 100)
const p_f4_a = ((prop_f1 + prop_f2 + prop_f3) / 100)
const p_f4_b = ((prop_f1 + prop_f2 + prop_f3 + prop_f4) / (100))
//console.log(p_f1_a, p_f1_b, p_f2_a, p_f2_b, p_f3_a,p_f3_b, p_f4_a, p_f4_b )
//generowanie wartości x i y

const x = [];
const y = [];

x[0] = 0; // wartość wyjściowa
y[0] = 0; // wartość wyjściowa

for (let i = 1; i <= iloscIteracji; i++) {  //pętla obliczająca wszystkie punkty

  if (l_Losowe[i - 1] <= p_f1_b) {

    x.push(((X_f1_a * x[i - 1]) + (X_f1_b * y[i - 1])))
    y.push((Y_f1_c * x[i - 1]) + (Y_f1_d * y[i - 1]) + Y_f1_e)
  }
  else if (l_Losowe[i - 1] >= p_f2_a && l_Losowe[i - 1] <= p_f2_b) {

    x.push((X_f2_a * x[i - 1]) + (X_f2_b * y[i - 1]))
    y.push((Y_f2_c * x[i - 1]) + (Y_f2_d * y[i - 1]) + Y_f2_e)
  }
  else if (l_Losowe[i - 1] >= p_f3_a && l_Losowe[i - 1] <= p_f3_b) {

    x.push((X_f3_a * x[i - 1]) + (X_f3_b * y[i - 1]))
    y.push((Y_f3_c * x[i - 1]) + (Y_f3_d * y[i - 1]) + Y_f3_e)
  }
  else if (l_Losowe[i - 1] >= p_f4_a) {

    x.push((X_f4_a * x[i - 1]) + (X_f4_b * y[i - 1]))
    y.push((Y_f4_c * x[i - 1]) + (Y_f4_d * y[i - 1]) + Y_f4_e)
  }
}

//generowanie komendy AutoCAD

const zaok = 6;
const tabPunktow = []  //tabelka do której wrzucimy gotową komende AutoCAD

for (let i = 0; i <= x.length - 2; i++) {  // pętla wsadzająca do tabelki komendy z punktami

  tabPunktow.push(`_point ${x[i].toFixed(zaok)},${y[i].toFixed(zaok)}`)  // komenda Autocad, od tego zależy co tutaj wpiszemy
}

//console.log(tabPunktow)

const pob = document.querySelector('#pobierz')

//Tworzenie pliku tekstowego

const pobierz = () => {
  const tekst = tabPunktow.join('\n');
  const blob = new Blob([tekst], { type: 'text/plain' });
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tablicawynikowa.txt'
  document.body.appendChild(a);
  a.click();
}

pob.addEventListener('click', pobierz)