//Filter job applications

const prompt = require('prompt-sync')();

let degree=prompt("Do you have the required degree? : ");
if(degree=="yes"){
    let exp=parseInt(prompt("How many years of experience do you have? : "));
    if(exp>=2){
        let certification=prompt("Do you have certifications? : ");
        if(certification=="yes"){
            let reLocate=prompt("Would you be willing to relocate? : ");
            if (reLocate=="yes"){
                console.log("Priority Review.")
            }
            else{
                console.log("Strong Candidate.")
            }
        }
        else{
            let reLocate=prompt("Would you be willing to relocate? : ");
            if (reLocate=="yes"){
                console.log("Priority Review.")
            }
            else{
                console.log("Qualified canidate.")
            }
        }
    }
    else{
        console.log("Entry-level consideration.");
    }
}
else{
    console.log("Unqualified.")
}