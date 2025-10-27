//Calculate total bill with these rules

const prompt = require('prompt-sync')();

let bill=parseInt(prompt("How much is your bill? : $"));
if(bill<=50){
    let reward=prompt("Do you have a rewards card? : ");
    if(reward=="yes"){
        card=0.1;
        total=bill-(bill*card);

        let tipAmount=prompt("Would you like to tip 15%? : ");
        if(tipAmount=="yes"){
            tip=0.15;
            tipTotal=total+(total*tip);
            console.log("Your total is $" + tipTotal);
        } 
        else{
            console.log("Your total is $" + total)
        }
    }
    else{
        let tipAmount=prompt("Would you like to tip 15%? : ");
        if(tipAmount=="yes"){
            tip=0.15
            endTotal=bill+(bill*tip);
            console.log("Your total is $" + endTotal);
        }
        else{
            console.log("Your total is $" + bill)
        }
    }
}
else{
    let party=parseInt(prompt("How many people in your party? : "));
    if(party>=6){
        gratuity=0.18;
        price=bill+(bill*gratuity);
        console.log("Your total is $" + price);
    }
    else{
        let decide=prompt("Would you like to tip 15, 18 or 20 percent? : ");
        if(decide=="15"){
            one=0.15;
            priceOne=bill+(bill*one);
            console.log("Your total is $" + priceOne)
        }
        else if(decide=="18"){
            two=0.18;
            priceTwo=bill+(bill*two);
            console.log("Your total is $" + priceTwo)
        }
        else if(decide=="20"){
            three=0.2;
            priceThree=bill+(bill*three);
            console.log("Your total is $" + priceThree)
        }
        else{
            console.log("Invalid amount of tip.")
        }
    }
}