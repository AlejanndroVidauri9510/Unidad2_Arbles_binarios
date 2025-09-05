//Creamos la claes nodo binario 
class Nodo{

    constructor(valor){
        this.valor = valor;
        this.izq = null;
        this.der = null;
    }
}

let arbolA = null;
let arbolB = null;
let contadorA=1;
let contadorB=1;

//Insertar el orden por niveles (BFS)

function insertar(raiz, valor){

    if (!raiz) return new  Nodo(valor);

    let queue = [raiz];

    while(queue.length>0){
        let actual = queue.shift();

        if (!actual.izq) {
            actual.izq= new Nodo(valor);
            break;            
        }else queue.push(actual.izq);
    
        if (!actual.der) {
            actual.der= new Nodo(valor);
            break;
       
        }else queue.push(actual.der);
    }
    return raiz;
}

function agregarNodoA(){
    arbolA = insertar(arbolA, contadorA++);
    dibujarArbol(arbolA, "svgA");
}

function agregarNodoB(){
    arbolB = insertar(arbolB, contadorB++);
    dibujarArbol(arbolB, "svgB");
}

function dibujarArbol(raiz, svgId){
    let svg = document.getElementById(svgId);
    svg.innerHTML="";
    if(!raiz)return;

    let nivel=0;
    let pos=[{nodo: raiz, x: 300, y:40}];


    while(pos.length >0){
        let siguiente=[];
        for(let{nodo,x,y}of pos){
            //Nodo
            svg.innerHTML +=`<circle cx="${x}" cy="${y}" r="20"></circle>`;
            svg.innerHTML +=`<text x="${x}" y="${y}">${nodo.valor}</tex>`;
            //Rama Izq
            if(nodo.izq){
                let xIzq= x-100 + nivel* -10;
                let yIzq= y + 60;
                svg.innerHTML += `<line x1="${x}" y1="${y+20}" x2="${xIzq}" y2="${yIzq-20}" stroke="black"/>`;
                siguiente.push({ nodo: nodo.izq, x: xIzq, y: yIzq });

            }

            //Rama derecha

            if(nodo.der){
                let xDer = x + 100 - nivel * 10;
                let yDer = y + 60;
                svg.innerHTML += `<line x1="${x}" y1="${y+20}" x2="${xDer}" y2="${yDer-20}" stroke="black"/>`;
                 siguiente.push({ nodo: nodo.der, x: xDer, y: yDer });
            }
        }
        pos = siguiente;
        nivel ++;
    }

}

function sonIdenticos(a, b){

    if (a === null && b === null) return true;
  if (a === null || b === null) return false;
  if (a.valor !== b.valor) return false;
  return sonIdenticos(a.izq, b.izq) && sonIdenticos(a.der, b.der);
}


function compararArboles(){
    let iguales = sonIdenticos(arbolA, arbolB);
    document.getElementById("resultado").textContent = iguales
     ? "✅ Los árboles A y B son idénticos"
    : "❌ Los árboles A y B son diferentes";

}