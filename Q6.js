//Calculate car insurance premium

const prompt = require('prompt-sync')();

base=1000
let age=parseInt(prompt("Enter age here: "));
if(age<25){
    fiveHun=500;
    secondPrice=base+fiveHun;
    let accident=prompt("Has this car been in accidents before, yes or no? : ");
    if(accident=="yes"){
        threeHun=300;
        thirdPrice=secondPrice+threeHun;
        console.log("Your total is $" + thirdPrice);
        let multiple=prompt("Do you have Multiple cars, yes or no? : ");
        if(multiple=="yes"){
            discount=0.1;
            multiPrice=thirdPrice-(thirdPrice*discount);
            console.log("Your final price is $" + multiPrice);
        }
        else{
            console.log("Your total is $" + thirdPrice);
        }
    }
    else{
        console.log("Your total is $" + secondPrice);
    }
}
else{
    let exp= parseInt(prompt("How many years of experience do you have? : "));
    if(exp>=5){
        let accident=prompt("Has this car been in accidents before, yes or no? : ");
        if(accident=="yes"){
            threeHun=300;
            fourthPrice=base+threeHun;
            console.log("Your total is $" + fourthPrice);
        }
        else{
            negHun=150;
            sixthPrice=base-negHun;
            console.log("Your total is $" + sixthPrice);
        }
    }
    else{
        twoHun=200;
        fifthPrice=base+twoHun;
        console.log("Your total is $" + fifthPrice);
    }
}