/* function myFunc() {
  console.log("excecuting myFunc");
}
myFunc(); */


/* 
(function myFunc() {
  console.log("excecuting myFunc");
})() */

/* (() =>{
  console.log("excecuting myFunc");
})() */

  (async() =>{
    const resultado = await Promise.resolve("promise resolved");
    console.log("excecuting myFunc", resultado);
})()