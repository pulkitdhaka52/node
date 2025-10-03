function sum(a,b){
    console.log(a+b);
}

function throttle(fn,delay){
    let flag=true;
    return function(...args){
        setTimeout(()=>{
            flag=true;
        }, delay)
        if(flag){
            fn.apply(this,args);
            flag=false;
        }
    }
}

const throttleFn = throttle(sum, 1000);
throttleFn(2,3)
setTimeout(()=>{
    throttleFn(4,4)
}, 500);
setTimeout(()=>{
    throttleFn(3,4)
}, 2000);