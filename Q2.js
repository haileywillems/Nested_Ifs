//Create a ticket pricing system

const prompt = require('prompt-sync')();

let weekend=prompt("Is it the Weekend? : ")
if(weekend==="yes"){
    let time=prompt("Do you want to see the movie before or after 5PM? : ")
    if(time=="before"){
        let price = 10;
        console.log("The set price is " + price);
        let age=parseInt(prompt("What is your age? : "));

        if(age>=65){
            let discount = 0.2;
            let finalPrice=price - (price*discount);
            console.log("Your total is $" + finalPrice);
        }
        else{
            console.log("Your total is $" + price);
        }
    }
    if(time=="after"){
        let price=15;
        console.log("The flat price is $" + price);
        let age = parseInt(prompt("What is your age? : "));
        if(age>=65){
            let discount = 0.2;
            let finalPrice=price-(price*discount);
            console.log("Your total is $" + finalPrice);
        }
        else{
            console.log("Your total is $" + price);
        }
    }
}
else{
    let price=8
    console.log("The final price is: " + price);
    let age = parseInt(prompt("What is your age? : "));
    if(age>=65){
            let discount = 0.2;
            let finalPrice=price-(price*discount);
            console.log("Your total is $" + finalPrice);
        }
        else{
            console.log("Your total is $" + price);
        }
}