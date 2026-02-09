const funButOk = document.createElement('button')

//Generowanie tablicy z liczbnami pseudolosowymi
const l_Losowe = [];     //tabelka do krótej wsadzimy pseudolosowe wartości

const iloscIteracji = 10;    //ilość iteracji

for (let i = 0; i <= iloscIteracji - 1; i++) {  //pętla wsadzająca do tabelki pseudolosowe wartości

  l_Losowe.push(Math.random())
}

console.log(l_Losowe)

//Generowanie inputów

const prop = document.querySelector(".prop")  //Pobieramy z plikuhtml div prop w którym będą inputy z proporcjami
const btnProp = document.querySelector('.okProp')
const propRow = document.querySelector('.propRow')
const row = document.querySelector('.row')

const ilprop = document.createElement("input");  //ilosc funkcji
ilprop.classList.add(`ilprop`)
prop.appendChild(ilprop)
ilprop.setAttribute('type', 'number')
btnProp.before(ilprop)

let hasRan = false

const btnOkProp = document.createElement('button')
btnOkProp.classList.add('btnOkProp')
btnOkProp.innerHTML = 'OK'

//Wstawnianie podaną ilość inputów

function funAddProp() {  //funkcja wstawiająca podaną ilość inputów
  if (!hasRan) {


    const tytulProp = document.createElement('p')  //Tworzenie
    tytulProp.classList.add('tytulProp')
    tytulProp.innerText = 'Podaj wartości poszczególnych funkcji'
    propRow.appendChild(tytulProp)

    for (let i = 1; i <= ilprop.value; i++) {  //pętla tworząca wartości  obiektu zmienne z proporcjami
      const boxProp = document.createElement('div')  //Tworzenie boxProp w któ©ym będzie p i input
      boxProp.classList.add('boxProp')  // Nadawanie klasy 

      const pProp = document.createElement('p') //Tworzenie p który będzie przed inputem oznaczał nr funkcji
      pProp.classList.add('pProp') //Nadawanie kasy pProp
      pProp.innerHTML = `F${i}` // wpisywanie do p nrfunkcji

      const propor = document.createElement("input");
      propor.classList.add(`proppr_${i}`)
      propor.classList.add(`proppr`)
      propor.setAttribute('type', 'number')
      propor.setAttribute('name', 'propor')

      propRow.appendChild(boxProp)
      //  propRow.appendChild(pProp) 
      boxProp.appendChild(pProp)
      boxProp.appendChild(propor)
    }
    hasRan = true;

    propRow.appendChild(btnOkProp)
  }
}

btnProp.addEventListener('click', funAddProp)
//ilprop.addEventListener('change', funAddProp)

//Obliczanie sum proporcji

const tabprop = [0]
const tabPropSum = []
let hasRun2 = false

function funAddFun() {

  if (!hasRun2) {

    for (let i = 1; i <= ilprop.value; i++) {



      tabprop.push(document.querySelector(`.proppr_${i}`).value)
    }
    console.log(tabprop);


    tabprop.push(1) //Wstawiamy na końcu tablicy 1 bo liczny od 0 do 1
    let sum = 0;

    for (let i = 0; i <= ilprop.value; i++) {
      const nextValue = parseFloat(tabprop[i]); // Oblicz wartość na podstawie aktualnej wartości w tablicy
      sum += nextValue; // Zaktualizuj sumę
      tabPropSum.push(sum / 100); // Dodaj wartość do tablicy
    }
    console.log("Tablica wynikowa:" + tabPropSum);


    //Tworzenie inputów dla zmiennych

    const wzory = document.querySelector(".wzory")  //Pobieranie elementu wzory 
    const funRow = document.querySelector('.funRow')

    funButOk.classList.add('funButOk')
    funButOk.innerHTML = 'OK'

    for (let irow = 1; irow <= ilprop.value; irow++) {  //pętla tworząca wartości  obiektu zmienne z czynnikami

      const boxFun = document.createElement('div')  //Tworzenie boxProp w któ©ym będzie p i input
      boxFun.classList.add('boxFun')  // Nadawanie klasy 

      const pFun = document.createElement('p') //Tworzenie p który będzie przed inputem oznaczał nr funkcji
      pFun.classList.add('pProp') //Nadawanie kasy pProp
      pFun.innerHTML = `F${irow}` // wpisywanie do p nrfunkcji
      boxFun.appendChild(pFun)

      for (let i = 1; i <= 6; i++) {     // pętla tyle razy ile jest współczynników w jednej funkkcji (6)
        const wczynnik1 = document.createElement("input");  //Tworzenie elementu input pole tekstowe
        wczynnik1.classList.add(`czynnik_${irow}_${i}`)  //dodawanie kalasy czynnik {i} inputowi
        wczynnik1.classList.add('czynnik') // dodawanie wszystkim inputom jednej klasy
        wczynnik1.setAttribute('type', 'number')  // dodawnaie inputowi atrybutu type
        wczynnik1.setAttribute('name', 'czynnik') // dodawanie inputowi atrybutu name
        boxFun.appendChild(wczynnik1)


      }
      funRow.appendChild(boxFun)

      //  boxFun.appendChild(wczynnik1)
    }
    funRow.appendChild(funButOk)
  }
  hasRun2 = true;
}

btnOkProp.addEventListener('click', funAddFun)

const yg = [0];
const xg = [0];

function funAddPoint() {
 

  const result = document.getElementById('results')

  ////======/////


  for (let i = 1; i < (l_Losowe.length); i++) {



    let tekst = ``;
    if (l_Losowe[i - 1] >= tabPropSum[i - 1] && l_Losowe[i - 1] < tabPropSum[i]) {

    let cz_1 = (document.querySelector(`.czynnik_${i}_1`).value)
    let cz_2 = (document.querySelector(`.czynnik_${i}_2`).value)
    let cz_3 = (document.querySelector(`.czynnik_${i}_3`).value)
    let cz_4 = (document.querySelector(`.czynnik_${i}_4`).value)
    let cz_5 = (document.querySelector(`.czynnik_${i}_5`).value)
    let cz_6 = (document.querySelector(`.czynnik_${i}_6`).value)

    let czn_1 = parseFloat(cz_1)
    let czn_2 = parseFloat(cz_2)
    let czn_3 = parseFloat(cz_3)
    let czn_4 = parseFloat(cz_4)
    let czn_5 = parseFloat(cz_5)
    let czn_6 = parseFloat(cz_6)


      xg.push(((czn_1 * xg[i - 1]) + (czn_2  * yg[i - 1]) + czn_3 ));
      yg.push((czn_4 * xg[i - 1]) + (czn_5  * yg[i - 1]) + czn_6 );

      tekst += `Liczba ${l_Losowe[i - 1]} jest większa lub równa ${tabPropSum[i - 1]} i mniejsza niż ${tabPropSum[i]}`;
      result.innerHTML = tekst
      console.log("result: " + result.innerHTML)
      console.log("Tyle razy wykonało się if")
      console.log(typeof(czn_1) +czn_1)
      console.log(typeof(l_Losowe.length)+ l_Losowe.length)
      console.log(typeof(tabPropSum[0]))
    }

      console.log(`Pętla zakończona. Całkowita liczba iteracji: ${i}`);
  }
  //console.log(xg)
  document.body.style.background = 'red'
  return { xg, yg }

}

//const wynikx = funAddPoint().xg;
//const wyniky = funAddPoint().yg;
//console.log(funAddPoint().xg)


funButOk.addEventListener('click', funAddPoint)