function isPrime(num){
    if(num < 1) return "not prime";

    for(let i=2;i<=Math.sqrt(num);i++){
        if( num % i == 0 ) return "not prime" 
    }

    return "prime";
}

for(let i=2; i < process.argv.length; i++){
    console.log(isPrime(process.argv[i]));
}
