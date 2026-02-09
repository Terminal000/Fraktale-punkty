// const objektProp = {}  //Tablica

// const prop = document.querySelector(".prop")  //Pobieramy z plikuhtml div prop w którym będą inputy z proporcjami

// //console.log(prop)

// const ilprop = document.createElement("input");  //ilosc funkcji
// ilprop.classList.add(`ilprop`)
// prop.appendChild(ilprop)
// ilprop.setAttribute('type', 'number')
// ilprop.setAttribute('value', '4')
// //const a=5;

// a = ilprop.value;

// console.log(a)

const tabprop = []

for (let i = 1; i <= a; i++) {  //pętla tworząca wartości  obiektu zmienne z proporcjami
  objektProp[`proporcje_f${i}`] = '';
  console.log(objektProp[`proporcje_f${i}`])

  const propor = document.createElement("input");
  propor.classList.add(`proppr_${i}`)
  propor.setAttribute('type', 'number')
  propor.setAttribute('name', 'propor')
  prop.appendChild(propor)
}

//generowanie inputów

objektProp.proporcje_f1 = 85;   //proporcje 
objektProp.proporcje_f2 = 7;
objektProp.proporcje_f3 = 4;
objektProp.proporcje_f4 = 1;
objektProp.proporcje_f4 = 1;
objektProp.proporcje_f4 = 1;
objektProp.proporcje_f4 = 1;



for (let i = 1; i <= a; i++) {
  tabprop.push(objektProp[`proporcje_f${i}`])
}
console.log(tabprop);

const tabPropSum = []
let sum = 0;

for (let i = 0; i < a-1; i++) {
  const nextValue = tabprop[i]; // Oblicz wartość na podstawie aktualnej wartości w tablicy
  sum += nextValue; // Zaktualizuj sumę
  tabPropSum.push(sum / 100); // Dodaj wartość do tablicy
}
console.log(tabPropSum);


const pr_f2_a = tabPropSum[0]
const pr_f3_a = tabPropSum[1]
const pr_f4_a = tabPropSum[2]

console.log(pr_f2_a, pr_f3_a, pr_f4_a, )