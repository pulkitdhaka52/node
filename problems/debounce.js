function sum (a,b){
    console.log(a+b);
}

function debounce(fn, delay){
    let timer;
    return function(...args){
        clearTimeout(timer);
        timer = setTimeout(()=>{
            fn.apply(this, args);
        },delay);
    }
}

const debounceFn = debounce(sum, 300);

debounceFn(2,3);

setTimeout(() => {
    debounceFn(2,2);
}, 200);

setTimeout(() => {
    debounceFn(4,3);
}, 200);
setTimeout(() => {
    debounceFn(4,5);
}, 900);