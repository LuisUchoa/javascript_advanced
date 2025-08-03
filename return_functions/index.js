//retornando functions

function criarPessoa(nome, sobrenome) {
    function myFunc() {
        return `${nome} ${sobrenome}`;          
    }
    return myFunc();
}

const myFunc = criarPessoa('Luis', 'Uchoa');
console.log(myFunc); // Luis Uchoa