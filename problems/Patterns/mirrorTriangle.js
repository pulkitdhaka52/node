const n =5

for(let i=0; i<n; i++){
    let row ="";
    for(j=0; j<n;j++){
        if(j<n-i-1){
            row = row+" ";
        }else{
            row = row+"*";
        }
    }
    console.log(row)
}
