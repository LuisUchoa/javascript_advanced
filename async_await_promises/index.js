/* setTimeout(() => {
  console.log('This is an async operation');
}, 1000); // This will log after 1 second

console.log('This is a synchronous operation'); // This will log immediately

 

(async () =>{
    const data = await new Promise((resolve) => {
        setTimeout(() => {
            resolve('Data fetched after 2 seconds');
        }, 2000);   
    });
        console.log(data); // This will log after 2 seconds  
})(); // Call the async function to see the result */

const data = await new Promise((resolve) => {
        setTimeout(() => {
            resolve('Data fetched after 2 seconds');
        }, 2000);   
    });
    console.log(data);

    console.log('Data fetched after 2 seconds');
