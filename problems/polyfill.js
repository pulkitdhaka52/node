Array.prototype.mymap = function(cb){
    let temp =[];
    for(let i =0; i<this.length;i++){
        temp.push(cb(this[i],i, this));
    }
    return temp;
}
const arr = new Array("pulkit", "dhakaa", "ayush", "kumar");
arr.mymap((item, index) => {
    console.log(item, "itemitemitemitem")
})


Array.prototype.myFilter = function (cb){
    let temp = [];
    for(let i =0; i<this.length;i++){
        if(cb(this[i],i, this)){
            temp.push(cb(this[i]));
        }
    }
    return temp;
}

Array.prototype.myFind = function (cb){
    for(let i =0; i<this.length;i++){
        if(cb(this[i],i, this)){
            return this[i];
        }
    }
    return temp;
}

const arr1 = new Array(1, 2,9,5,6,7,8,8,8999);

const filter1 = arr1.myFilter((item)=>{
    if(item > 6){
        return item;
    }
})

const find1 = arr1.myFind((item) => item > 8);
console.log(find1)

console.log(filter1, "filter1filter1filter1")


Array.prototype.myReduce = function (cb, acc){
    let temp = acc;
    for(let i=0; i<this.length; i++){
        temp = temp ? cb(temp, this[i], i, this) : this[i];
    }
    return temp;
}

arr2 = new Array(1,3,5,6,7,7);

const x = arr2.myReduce((acc, curr)=>{
    acc = acc+curr;
    return acc;
}, 0)
console.log(x, "==========")