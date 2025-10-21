   // 1 CI TASK 

function isPowerOfNumber(num){
    if(num<=0)
        return "quvveti deyil";
    while(num % 2==0){
        num=num/2;
    }
    if(num == 1){
        return "quvvetidir"
    }
    else{
        return "quvveti deyil"
    } 
}
console.log(isPowerOfNumber(3));
console.log(isPowerOfNumber(8));

  // 2 ci TASK

function isComposite(num){
    if(num<2) 
        return false;
    for(let i = 2; i < num; i++){
    if(num% i == 0)
        return true;
    }
    return false;
}
console.log(isComposite(7));
console.log(isComposite(8));

    // 3 CU TASK 

function countDigits(num){
    let digits = num.toString().length;
    console.log("Count: ", digits);
}
countDigits(4567);

    // 4 CU TASK
    function sumDigits(num){
        if(num < 10)
            return num;
        return (num % 10) + sumDigits(Math.floor(num/10));
    }
    console.log(sumDigits(2025));


