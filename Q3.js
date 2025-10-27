//Calculate year-end bonus

const prompt = require('prompt-sync')();


let years=parseInt(prompt("How many years have you worked here? : "));
if(years>=5){
    base=1000
    let bonus=0.5;
    let pay=base+(base*bonus);
    console.log("You will be paid $" + pay);
    let rate=parseInt(prompt("What is your performace rating 1-5? :"));
    if(rate===5){
        let five=2000;
        let finalPay=pay+five;
        console.log("Your final pay is $" + finalPay);
    }
    else if(rate===4){
        let four=1000;
        let finalPay=pay+four;
        console.log("Your final pay is $" + finalPay);
    }
    else{
        console.log("You will be paid $" + pay);
    }
}
else{
    base=1000
    console.log("You will be paid $" + base)
    let rate=parseInt(prompt("What is your performace rating 1-5? :"));
    if(rate=5){
        let five=2000;
        let finalBase=base+five;
        console.log("Your final pay is $" + finalBase);
    }
    else{
        base=1000
        console.log("You will be paid $" + base)
    }
}