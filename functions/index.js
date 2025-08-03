//parametro posicional

/* function greet(name = 'World') {
    console.log(`Hello, ${name}!`);
}

greet(); */

//atribuição por desestruturação
/* const { nome, idade} = {
    nome: 'Uchoa',
    idade: 30
};

console.log(nome, idade); // Uchoa */

/* function greet({ nome, idade}, res = 'Uchoa2') {
    console.log(nome, idade, res);
} */

    function greet() {
    console.log(arguments[0]);
}

greet({ nome: 'Uchoa', idade: 30 }, 'Uchoa2'); // Alice 30 undefined


