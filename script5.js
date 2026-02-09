// Generowanie przycisku
const funButOk = document.createElement('button');

// Generowanie tablicy z liczbami pseudolosowymi
const l_Losowe = []; // tabela do której wsadzimy pseudolosowe wartości

const iloscIteracji = 100000; // ilość iteracji

for (let i = 0; i < iloscIteracji; i++) { // pętla wsadzająca do tabelki pseudolosowe wartości
  l_Losowe.push(Math.random());
}

console.log(l_Losowe);

// Generowanie inputów
const prop = document.querySelector(".prop"); // Pobieramy z pliku html div prop w którym będą inputy z proporcjami
const btnProp = document.querySelector('.okProp');
const propRow = document.querySelector('.propRow');
const row = document.querySelector('.row');

const ilprop = document.createElement("input"); // ilość funkcji
ilprop.classList.add(`ilprop`);
prop.appendChild(ilprop);
ilprop.setAttribute('type', 'number');
btnProp.before(ilprop);

let hasRan = false;

const btnOkProp = document.createElement('button');
btnOkProp.classList.add('btnOkProp');
btnOkProp.innerHTML = 'OK';

// Wstawianie podanej ilości inputów
function funAddProp() { // funkcja wstawiająca podaną ilość inputów
  if (!hasRan) {
    const tytulProp = document.createElement('p'); // Tworzenie
    tytulProp.classList.add('tytulProp');
    tytulProp.innerText = 'Podaj wartości poszczególnych funkcji';
    propRow.appendChild(tytulProp);

    for (let i = 1; i <= ilprop.value; i++) { // pętla tworząca wartości obiektu zmienne z proporcjami
      const boxProp = document.createElement('div'); // Tworzenie boxProp w którym będzie p i input
      boxProp.classList.add('boxProp'); // Nadawanie klasy 

      const pProp = document.createElement('p'); // Tworzenie p który będzie przed inputem oznaczał nr funkcji
      pProp.classList.add('pProp'); // Nadawanie kasy pProp
      pProp.innerHTML = `F${i}`; // wpisywanie do p nr funkcji

      const propor = document.createElement("input");
      propor.classList.add(`proppr_${i}`);
      propor.classList.add(`proppr`);
      propor.setAttribute('type', 'number');
      propor.setAttribute('name', 'propor');

      propRow.appendChild(boxProp);
      boxProp.appendChild(pProp);
      boxProp.appendChild(propor);
    }
    hasRan = true;
    propRow.appendChild(btnOkProp);
  }
}

btnProp.addEventListener('click', funAddProp);

// Obliczanie sum proporcji
const tabprop = [0];
const tabPropSum = [];
let hasRun2 = false;

function funAddFun() {
  if (!hasRun2) {
    const pFun = document.createElement('div')


    for (let i = 1; i <= ilprop.value; i++) {
      tabprop.push(document.querySelector(`.proppr_${i}`).value);
    }
    console.log(tabprop);

    tabprop.push(1); // Wstawiamy na końcu tablicy 1 bo liczny od 0 do 1
    let sum = 0;

    for (let i = 0; i <= ilprop.value; i++) {
      const nextValue = parseFloat(tabprop[i]); // Oblicz wartość na podstawie aktualnej wartości w tablicy
      sum += nextValue; // Zaktualizuj sumę
      tabPropSum.push(sum / 100); // Dodaj wartość do tablicy
    }
    console.log("Tablica wynikowa:" + tabPropSum);

    // Tworzenie inputów dla zmiennych
    // const wzory = document.querySelector(".wzory"); // Pobieranie elementu wzory 
    const funRow = document.querySelector('.funRow');

    pFun.classList.add('pFun')
    //  pFun.innerHTML= "abc"
    funRow.appendChild(pFun)

    const letters = ['a', 'b', 'c', 'd', 'e', 'f'];

    for(let i = 0; i < 6; i++) {
      const pn = document.createElement('p');
      pn.innerHTML = letters[i];
      pFun.appendChild(pn);
    }

    funButOk.classList.add('funButOk');
    funButOk.innerHTML = 'OK';

    for (let irow = 1; irow <= ilprop.value; irow++) { // pętla tworząca wartości obiektu zmienne z czynnikami
      const boxFun = document.createElement('div'); // Tworzenie boxProp w którym będzie p i input
      boxFun.classList.add('boxFun'); // Nadawanie klasy 

      const pFun = document.createElement('p'); // Tworzenie p który będzie przed inputem oznaczał nr funkcji
      pFun.classList.add('pProp'); // Nadawanie kasy pProp
      pFun.innerHTML = `F${irow}`; // wpisywanie do p nr funkcji
      boxFun.appendChild(pFun);

      for (let i = 1; i <= 6; i++) { // pętla tyle razy ile jest współczynników w jednej funkcji (6)
        const wczynnik1 = document.createElement("input"); // Tworzenie elementu input pole tekstowe
        wczynnik1.classList.add(`czynnik_${irow}_${i}`); // dodawanie klasy czynnik {i} inputowi
        wczynnik1.classList.add('czynnik'); // dodawanie wszystkim inputom jednej klasy
        wczynnik1.setAttribute('type', 'number'); // dodawanie inputowi atrybutu type
        wczynnik1.setAttribute('name', 'czynnik'); // dodawanie inputowi atrybutu name
        boxFun.appendChild(wczynnik1);
      }
      funRow.appendChild(boxFun);
    }
    funRow.appendChild(funButOk);
  }
  hasRun2 = true;
}

const butDown = document.createElement('button')
btnOkProp.addEventListener('click', funAddFun);

//const result = document.getElementById('results');
const yg = [0];
const xg = [0];

let hasRun3 = false;

function funAddPoint() {

  if (!hasRun3) {
    for (let i = 1; i < l_Losowe.length; i++) {
      let tekst = ``;
      for (let j = 1; j <= ilprop.value; j++) {
        if (l_Losowe[i - 1] >= tabPropSum[j - 1] && l_Losowe[i - 1] < tabPropSum[j]) {
          let cz_1 = document.querySelector(`.czynnik_${j}_1`).value;
          let cz_2 = document.querySelector(`.czynnik_${j}_2`).value;
          let cz_3 = document.querySelector(`.czynnik_${j}_3`).value;
          let cz_4 = document.querySelector(`.czynnik_${j}_4`).value;
          let cz_5 = document.querySelector(`.czynnik_${j}_5`).value;
          let cz_6 = document.querySelector(`.czynnik_${j}_6`).value;

          let czn_1 = parseFloat(cz_1);
          let czn_2 = parseFloat(cz_2);
          let czn_3 = parseFloat(cz_3);
          let czn_4 = parseFloat(cz_4);
          let czn_5 = parseFloat(cz_5);
          let czn_6 = parseFloat(cz_6);

          xg.push((czn_1 * xg[i - 1]) + (czn_2 * yg[i - 1]) + czn_3);
          yg.push((czn_4 * xg[i - 1]) + (czn_5 * yg[i - 1]) + czn_6);

          //  tekst += `Liczba ${l_Losowe[i - 1]} jest większa lub równa ${tabPropSum[j - 1]} i mniejsza niż ${tabPropSum[j]}`;
          //  result.innerHTML = tekst;
          //  console.log("result: " + result.innerHTML);
        }
      }
      //   console.log(`Pętla zakończona. Całkowita liczba iteracji: ${i`);
    }
  //  console.log("xg: ", xg);
  //  console.log("yg: ", yg);
    document.body.style.background = 'rgb(0, 150, 32)';

    return { xg, yg };
  }
  hasRun3 = true;
}  //koniec funAddPoint



function FunButOk() {

  let hasRun5 = false;

  funButOk.addEventListener('click', () => {

    if (!hasRun5) {
      const result = funAddPoint();
      const { xg, yg } = funAddPoint();
      console.log("Wynik xg: ", result.xg);
      console.log("Wynik yg: ", result.yg);

      butDown.classList.add('butDown')
      document.body.appendChild(butDown)
      butDown.innerHTML = 'Generuj'

      hasRun5 = true;
    }
  });


} //koniec FunButOk
FunButOk()

const pob = document.querySelector('#pobierz')
pob.setAttribute('disabled', 'true')

//Generowanie punktów autocad


function FunDown() {


  const zaok2 = 6;
  const wynikxy = []  //tabelka do której wrzucimy gotową komende AutoCAD

  for (let i = 0; i <= (l_Losowe.length - 1); i++) {  // pętla wsadzająca do tabelki komendy z punktami

    wynikxy.push(`_point ${xg[i].toFixed(zaok2)},${yg[i].toFixed(zaok2)}`)  // komenda Autocad, od tego zależy co tutaj wpiszemy
  }

  const wzory = document.querySelector('.wzory')
  wzory.innerHTML = "Punkty zostały wygenerowane. Teraz kliknij przycisk 'Pobierz' aby pobrac plik xlsx z punktami"

  //Tworzenie pliku tekstowego

  const pobierz = () => {
    const tekst = wynikxy.join('\n');
    const blob = new Blob([tekst], { type: 'text/plain' });
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tablicawynikowa.xlsx'
    document.body.appendChild(a);
    a.click();

  }
  pob.removeAttribute('disabled')

  pob.addEventListener('click', pobierz)

}

butDown.addEventListener('click', FunDown)