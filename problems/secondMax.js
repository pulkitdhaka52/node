const arr1 = [1,2,5,67,7,8,88,55,77];

function findSecondMax(arr){
    let secMax = -1;
    let max = 0;
    for(let i=1; i<arr.length; i++){
        if(arr[i] > arr[max]){
            secMax = max;
            max = i;
        }else if(arr[i] > arr[secMax] && arr[max] > arr[i]){ //arr[max] > arr[i] added to remove duplicates 
            secMax = i;
        }
    }
    return arr[secMax];
}

console.log(findSecondMax(arr1))