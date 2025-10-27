//Check if someone is eligible for a loan

const prompt = require('prompt-sync')();

let age=prompt("Enter your age here: ");
if(age>=21){
    console.log("Perfect!");
    let income=parseInt(prompt("Enter income here: "));
    if(income>=30000){
        console.log("Perfect!");
        let credit=parseInt(prompt("Enter credit score here: "));
        if(credit>=650){
            console.log("Approved!");
        }
        else{
            console.log("Credit score too low.");
        }
    }
    else{
        console.log("Income is not enough.");
    }
}
else{
    console.log("You are too young.");
}