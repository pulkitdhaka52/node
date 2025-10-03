const n=5;

for(let i=1;i<=n; i++){
    let row ="";
    for(j=1;j<=(n+1)-i;j++){
        row= row+j;
    }
    console.log(row);
}