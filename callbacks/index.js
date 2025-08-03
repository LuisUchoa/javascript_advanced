function main(callback) {
    setTimeout(() => callback(), 2000); 
}

main(() => {
    console.log('Callback executed after 2 seconds');
}); // This will log after 2 seconds