//Calculate monthly membership fee

const prompt = require('prompt-sync')();

let base=50

let membership=prompt("Do you have the Basic, Premium, or VIP membership? : ");
if(membership=="basic"){
    let student=prompt("Are you a student? : ")
    if(student=="yes"){
        discount=0.2;
        bst=base-(base*discount);

        let contract=prompt("Do you have a yearly contract? : ");
        if(contract=="yes"){
            cyTotal1=base*10;
            console.log("Your total is $" + cyTotal1 + " a year.")
        }
        else{
            console.log("Your membership total is $" + bst + " a month.");
        }
    }
    else if(student=="no"){
        
        let contract=prompt("Do you have a yearly contract? : ");
        if(contract=="yes"){
            cyTotal2=base*10;
            console.log("Your total is $" + cyTotal2 + " a year.")
        }
        else{
            console.log("Your membership total is $" + base + " a month");
        }
    }
}
else if(membership=="premium"){
    let thirty=30;
    let premiumTotal=base+thirty;

    let student=prompt("Are you a student? : ")
    if(student=="yes"){
        discount=0.2;
        pst=premiumTotal-(premiumTotal*discount);

        let contract=prompt("Do you have a yearly contract? : ");
        if(contract=="yes"){
            cyTotal3=base*10;
            console.log("Your total is $" + cyTotal3 + " a year.")
        }
        else{
            console.log("Your membership total is $" + pst + " a month.");
        }
    }

    else if(student=="no"){
        let contract=prompt("Do you have a yearly contract? : ");
        if(contract=="yes"){
            cyTotal4=base*10;
            console.log("Your total is $" + cyTotal4 + " a year.")
        }
        else{
            console.log("Your membership total is $" + premiumTotal + " a month.");
        }
    }
}
else if(membership=="VIP"){
    let seven=70;
    let vipTotal=base+seven;
    let student=prompt("Are you a student? : ")
    if(student=="yes"){
        discount=0.2;
        vst=vipTotal-(vipTotal*discount);
        
        let contract=prompt("Do you have a yearly contract? : ");
        if(contract=="yes"){
            cyTotal5=base*10;
            console.log("Your total is $" + cyTotal5 + " a year.")
        }
        else{
            console.log("Your membership total is $" + vst + " a month.");
        }
    }

    else if(student=="no"){
        let contract=prompt("Do you have a yearly contract? : ");
        if(contract=="yes"){
            cyTotal2=base*10;
            console.log("Your total is $" + cyTotal2 + " a year.")
        }
        else{
            console.log("Your membership total is $" + vipTotal + " a month.");
        }
    }
}
else{
    console.log("Invalid membership name.")
}