//Process an order with multiple checks

const prompt = require('prompt-sync')();

let item=prompt("Is this item in stock? :");
if(item=="yes"){
    console.log("Perfect!")
    let payment=prompt("Are you paying with Credit Card or PayPal? :");

    if(payment=="Credit Card"){
        console.log("Perfect!")
        let valid=prompt("Is your account valid, yes or no? :");

        if(valid=="yes"){
            console.log("Perfect!");
            let shipAdd=prompt("Is your shipping address domestic or international? :");
            if(shipAdd=="domestic"){
                console.log("We are processing your order now!")
            }
            else if(shipAdd=="international"){
                console.log("If country is supported we will start shipping proccess now!")
            }
            else{
                console.log("Invalid.")
            }
        }
        else{
            console.log("Cannot continue without validity.");
        }
    }

    else if(payment=="Paypal"){
        console.log("Perfect!");
        let valid=prompt("Is your account verified, yes or no? :");

        if(valid=="yes"){
            console.log("Perfect!");
            let shipAdd=prompt("Is your shipping address domestic or international? :");
            if(shipAdd=="domestic"){
                console.log("We are processing your order now!")
            }
            else if(shipAdd=="international"){
                console.log("If country is supported we will start shipping proccess now!")
            }
            else{
                console.log("Invalid.")
            }
        }
        else{
            console.log("Cannot continue without varrifacation.");
        }
    }

    else{
        console.log("Payment method invalid.");
    }
}
else{
    console.log("Not in stock - Cannot continue.");
}