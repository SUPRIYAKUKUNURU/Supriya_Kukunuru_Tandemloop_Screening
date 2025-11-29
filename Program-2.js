function generateSeries(a){
    let result = [];
    for(let i = 1; i <= a * 2 - 1; i += 2){
        result.push(i);
    }
    return result;
}

console.log(generateSeries(4));
