const obj_ = {a:1, b:{c:1,d:{e:4}}, f: {g:1}, h:{i:1,j:{k:1}}};


function flattenObj(obj, prefix="", result ={}){
    for(key in obj){
        let newKey = prefix ? prefix + "."+key : key;
        if(typeof obj?.[key] == 'object'){
            flattenObj(obj[key], newKey, result)
        }else{
            result[newKey] = obj[key];
        }
        
    }
    return result;
}

console.log(flattenObj(obj_))