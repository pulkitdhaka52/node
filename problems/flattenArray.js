const arr_ = [1,[2,4],[4,6,[7689,8987]]]

function flattenArray (arr){
    let result = [];
    for(let i=0; i<arr.length;i++){
        if(Array.isArray(arr[i])){
            result.push(...flattenArray(arr[i]));
        }else{
            result.push(arr[i]);
        }
    }
    return result;
}

console.log(flattenArray(arr_))