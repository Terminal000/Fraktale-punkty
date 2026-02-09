// Generowanie przycisku
const funButOk = document.createElement('button');
const pWar = document.querySelector(".pWar")

// Generowanie tablicy z liczbami pseudolosowymi
const l_Losowe = []; // tabela do której wsadzimy pseudolosowe wartości

// ilość funkcji

//const iloscIteracji = 100000; // ilość iteracji

// Generowanie inputów
const prop = document.querySelector(".prop"); // Pobieramy z pliku html div prop w którym będą inputy z proporcjami
const btnProp = document.querySelector('.okProp');
const propRow = document.querySelector('.propRow');
const row = document.querySelector('.row');

const pIter = document.createElement('p');
pIter.classList.add('pIter');
pIter.innerHTML = `Podaj ilość iteracji`
prop.appendChild(pIter);


const ilprop = document.createElement("input"); // ilość funkcji
ilprop.classList.add(`ilprop`);
prop.appendChild(ilprop);
ilprop.setAttribute('type', 'number');
btnProp.before(ilprop);
btnProp.before(pIter);



const ilIter = document.createElement("input");
ilIter.classList.add(`ilIter`);
prop.appendChild(ilIter);
ilIter.setAttribute('type', 'number');
btnProp.before(ilIter);


let hasRan = false;

const btnOkProp = document.createElement('button');
btnOkProp.classList.add('btnOkProp');
btnOkProp.innerHTML = 'OK';

// Wstawianie podanej ilości inputów
function funAddProp() { // funkcja wstawiająca podaną ilość inputów

  const ilIterValue = ilIter.value
  const ilpropValue = ilprop.value;
  if ((Number.isInteger(Number(ilpropValue)) && ilpropValue !== '') && (Number.isInteger(Number(ilIterValue)) && ilIterValue !== '')) {
    pWar.textContent = ""
    if (!hasRan) {

      for (let i = 0; i < (parseFloat(ilIterValue)); i++) { // pętla wsadzająca do tabelki pseudolosowe wartości
        l_Losowe.push(Math.random());
      }

      console.log(l_Losowe);

      const tytulProp = document.createElement('p'); // Tworzenie
      tytulProp.classList.add('tytulProp');
      tytulProp.innerText = 'Podaj proporcje poszczególnych funkcji';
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
  else {
    pWar.textContent = "Pole ilości funkcji oraz ilości iteracji muszą zawierać liczbę całowitą!"
    console.log(ilIterValue)
  }

} //koniec funkcji funAddProp

btnProp.addEventListener('click', funAddProp);

// Obliczanie sum proporcji
const tabprop = [0];
const tabPropSum = [];
let hasRun2 = false;
let hasRun11 = false;


function funAddFun1() {


  function validFunAddFun1() { //funkcja walidująca poprawność danych
    for (let i = 1; i <= ilprop.value; i++) {

      let sumtemp = 0;

      for (let i = 1; i <= ilprop.value; i++) { //pętla zliczająca sumę proporcji

        const nextValue = parseFloat(document.querySelector(`.proppr_${i}`).value); // Oblicz wartość na podstawie aktualnej wartości w inputa
        sumtemp += nextValue; // Zaktualizuj sumę
      }

      console.log(sumtemp)

      if ((!isNaN(parseFloat(document.querySelector(`.proppr_${i}`).value)) && (!isNaN(document.querySelector(`.proppr_${i}`).value) !== '')) && sumtemp == 100) { //warunki walidacji
        return true;
      }
      return false;
    }
  }

  if (validFunAddFun1()) {

    if (!hasRun11) {

      for (let i = 1; i <= ilprop.value; i++) {
        tabprop.push(document.querySelector(`.proppr_${i}`).value);
      }
      // console.log((validFunAddFun1()));

      tabprop.push(1); // Wstawiamy na końcu tablicy 1 bo liczny od 0 do 1
      let sum = 0;

      for (let i = 0; i <= ilprop.value; i++) {
        const nextValue = parseFloat(tabprop[i]); // Oblicz wartość na podstawie aktualnej wartości w tablicy

        sum += nextValue; // Zaktualizuj sumę
        tabPropSum.push(sum / 100); // Dodaj wartość do tablicy
      }

      funAddFun()
      pWar.textContent = ""
      console.log(sum)
      hasRun11 = true
    }
  } else {
    pWar.textContent = "Pola proporcji muszą zawierać liczbę oraz ich suma musi wynosić 100!"

  }

  console.log("Tablica wynikowa:" + tabPropSum);


}  // koniec funcji funAddFun1

function funAddFun() {
  if (!hasRun2) {
    const pFun = document.createElement('div')

    // Tworzenie inputów dla zmiennych
    // const wzory = document.querySelector(".wzory"); // Pobieranie elementu wzory 
    const funRow = document.querySelector('.funRow');

    pFun.classList.add('pFun')
    //  pFun.innerHTML= "abc"
    funRow.appendChild(pFun)

    const letters = ['a', 'b', 'c', 'd', 'e', 'f'];

    for (let i = 0; i < 6; i++) {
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

    hasRun2 = true;
  }
}  //koniec funkcji funAddFun

const butDown = document.createElement('button')
btnOkProp.addEventListener('click', funAddFun1);

//const result = document.getElementById('results');
const yg = [0];
const xg = [0];
const zoom = ['z', 'o']; //tworzenie tablicy zoom i dodanie odrazu do niej komendy z i o z autoCada

let hasRun3 = false;

let validfunAddPoint

function funAddPoint1() {
  let bol = true;
  ///////////////////////////////////////////////////
  validfunAddPoint = function () {

    for (let j = 1; j <= ilprop.value; j++) {
      for (let i = 1; i <= 6; i++) {

        if (isNaN(parseFloat(document.querySelector(`.czynnik_${j}_${i}`).value)) && ((document.querySelector(`.czynnik_${j}_${i}`).value) == '')) {
          pWar.textContent = "Każda  wartosć musi być liczbą"
          bol = false
        }
      }
      if (bol === true) {
        console.log("warunek działa")
        pWar.textContent = ""

        funAddPoint();

      }
      else {

        pWar.textContent = "Każda  wartosć musi być liczbą"
        document.body.style.background = "#555"

      }
    }
  }

  ///////////////////////////////////////

  /* else {
     pWar.textContent = " Każde pole czynników musi zawierać liczbę!"
     console.log()
 
   }*/
  console.log(validfunAddPoint())
}




function funAddPoint() {

  // if (!hasRun3) {
  for (let i = 1; i < l_Losowe.length; i++) {
    let tekst = ``;
    for (let j = 1; j <= ilprop.value; j++) {
      if (l_Losowe[i - 1] >= tabPropSum[j - 1] && l_Losowe[i - 1] < tabPropSum[j]) {  //sprawdzanie warunku w którym przedziale proporcji mieści się losowa liczba

        const czynniki = []; //tablica przechowująca inputy jako string
        const czn_ = []; //tablica przechowująca dane jako number

        for (let i = 1; i <= 6; i++) {   //pętla dynamicznie zczytująca wartości z inputow i dodająca te wartości od tablicy czn_
          const cz = document.querySelector(`.czynnik_${j}_${i}`).value;  //zczytywanie wartośći z inputów
          czynniki.push(cz); //dodawanie do tablicy zczytanych wartości
          czn_.push(parseFloat(cz)); // zamiana na typ numbee i dodawanie do tablicy
        }

        xg.push((czn_[0] * xg[i - 1]) + (czn_[1] * yg[i - 1]) + czn_[2]);  //wzór na punkty w postaci x = ax + by + c
        yg.push((czn_[3] * xg[i - 1]) + (czn_[4] * yg[i - 1]) + czn_[5]);  //wzór na punkty w postaci y = ax + by + c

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


  //Tworznie tablicy która przybliża układ do naszego fraktala


  const minX = ((Math.min(...xg)) * 1.1).toFixed(6);
  const maxX = ((Math.max(...xg)) * 1.1).toFixed(6);
  const minY = ((Math.min(...yg)) * 1.1).toFixed(6);
  const maxY = ((Math.max(...yg)) * 1.1).toFixed(6);

  zoom.push((`${maxX},${maxY}`)) //prawy górny róg okna
  zoom.push((`${minX},${minY}`)) //lewey dolny róg okna
  hasRun3 = true;

  // }
  return { xg, yg };



}  //koniec funAddPoint




function FunButOk() {
  let hasRun5 = false;

  funButOk.addEventListener('click', () => {
    funAddPoint1();

    if (validfunAddPoint()) {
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
    }
  });

  console.log("funkcja FunButOk")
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

  wynikxy.unshift(...zoom) //dodawnie na początek tablicy wynikxy całej tablicy zoom za pomocą spread

  const wzory = document.querySelector('.wzory')
  wzory.innerHTML = "Punkty zostały wygenerowane. Teraz kliknij przycisk 'Pobierz' aby pobrac plik tekstowy z punktami"

  //Tworzenie pliku tekstowego

  const pobierz = () => {
    const tekst = wynikxy.join('\n');
    const blob = new Blob([tekst], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tablicawynikowa.txt'
    document.body.appendChild(a);
    a.click();

  }
  pob.removeAttribute('disabled')

  pob.addEventListener('click', pobierz)

}

butDown.addEventListener('click', FunDown)