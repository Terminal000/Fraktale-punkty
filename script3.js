//generowanie tablicy dla współczynników

const wzory = document.querySelector(".wzory")  //Towrzenie elementu wzory 
//const czynniki = {}  // Tworzenie obiektu czynniki w ktorym 

for (let irow = 1; irow <= ilprop.value; irow++) {  //pętla tworząca wartości  obiektu zmienne z czynnikami
  //  const row = document.createElement('div')  // Tworzenie diva
  // row.innerHTML = `F${irow}: `  //wpisywanie na początku wiersza F{i}

  // czynniki[`czynnik_f${irow}`] = {} //Tworzenie obiektów czynnik f{i} (tyle ile ma być funkcji) w obiekcie czynniki
  for (let i = 1; i <= 6; i++) {     // pętla tyle razy ile jest współczynników w jednej funkkcji (6)
    //    const podczynnik = `czynniki_f${irow}_${i}`  //Tworeznie zmiennej odpowiadającej pojedynczemu czynnikowi w obiekcie(pojedyncza wartość)
    // czynniki[`czynnik_f${irow}`][podczynnik] = ''// Dodawanie do każdego obiektu czynnika {i} podczynników czynnik {irow} {i}

    const wczynnik1 = document.createElement("input");  //Tworzenie elementu input pole tekstowe
    //  row.classList.add(`row${irow}`)  // dodawanie do inputa klas row {i} tyle ile funkcji
    wczynnik1.classList.add(`czynnik_${irow}_${i}`)  //dodawanie kalasy czynnik {i} inputowi
    wczynnik1.classList.add('czynnik') // dodawanie wszystkim inputom jednej klasy
    wczynnik1.setAttribute('type', 'number')  // dodawnaie inputowi atrybutu type
    wczynnik1.setAttribute('name', 'czynnik') // dodawanie inputowi atrybutu name
    row.appendChild(wczynnik1)
    // czynniki[`czynnik_f${irow}`][podczynnik] = 1  //`czynnik_${irow}_${i}`
    console.log(wczynnik1)
  }
  //wzory.appendChild(row)  //dodawanie wierszy do diva wzory
}

///////////////////////////////////////////////////////////////////////


function generatorWarunkow() {

  //   const arrayInput = [0, 0.85, 0.92, 0.99, 1];
  //   const aaa = parseFloat(0.9567)

  //   //wprawdzanie w którym przedziale znajduje się wartość lowowana

  //   const result = document.getElementById('results')
  // /////=====/////// dodane na próby
  //   result.innerHTML = "";
  const xg = [0];
  const yg = [0];
  // wartość wyjściowa

  ////======/////
  let i
  for (i = 1; i < ilprop.value.length - 1; i++) {
    let tekst = ``;
    if (l_Losowe[i - 1] >= arrayInput[i - 1] && l_Losowe[i - 1] < arrayInput[i]) {

      xg.push(((document.querySelector(`.czynniki_f${i}_1`).value) * xg[i - 1]) + ((document.querySelector(`.czynniki_f${i}_2`).value) * yg[i - 1]) + (document.querySelector(`.czynniki_f${i}_3`).value))
      yg.push(((document.querySelector(`.czynniki_f${i}_4`).value) * xg[i - 1]) + ((document.querySelector(`.czynniki_f${i}_5`).value) * yg[i - 1]) + (document.querySelector(`.czynniki_f${i}_6`).value))

      //      tekst += `Liczba ${aaa} jest większa lub równa ${arrayInput[i - 1]} i mniejsza niż ${arrayInput[i]}`;
      //       result.innerHTML = tekst
      //     //  console.log("result: " + result.innerHTML)
    }
  }
  //console.log(xg)
  return { xg, yg }

}

generatorWarunkow();
const wynikx = generatorWarunkow().xg;
const wyniky = generatorWarunkow().yg;
console.log(generatorWarunkow().xg)
//console.log(wyniky)

const zaok2 = 6;
const wynikxy= []  //tabelka do której wrzucimy gotową komende AutoCAD

for (let i = 0; i <= 10000 - 1; i++) {  // pętla wsadzająca do tabelki komendy z punktami

  wynikxy.push(`_point ${wynikx[i].toFixed(zaok2)},${wyniky[i].toFixed(zaok2)}`)  // komenda Autocad, od tego zależy co tutaj wpiszemy
}

const pob2 = document.querySelector('#pobierz2')

//Tworzenie pliku tekstowego

const pobierz2 = () => {
  const tekst2 = wynikxy.join('\n');
  const blob2 = new Blob([tekst2], { type: 'text/plain' });
  const url2 = URL.createObjectURL(blob2)
  const a2 = document.createElement('a');
  a2.href = url2;
  a2.download = 'tablicawynikowa2.txt'
  document.body.appendChild(a2);
  a2.click();
}

pob2.addEventListener('click', pobierz2)