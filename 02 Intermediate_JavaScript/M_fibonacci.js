function fibonacci(num){
    var array = [];
    if(num === 1){
        arr = [0];
    }else if(num === 2){
        array = [0,1];
    }else{
        array = [0,1];
        for(var i = 2 ; i < num ; i++){
            array.push(array[array.length - 2] + array[array.length - 1] );
            // arr[n-2] + arr[n-1]
        }
    }
    return array;
}

console.log(fibonacci(7));