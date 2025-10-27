//Determine admission status

const prompt = require('prompt-sync')();

let gpa=parseInt(prompt("What is your GPA? :"));
if(gpa>=3){
    console.log("Perfect!");
    let sat=parseInt(prompt("What is your SAT score? :"));
    if(sat>=1200){
        console.log("Amazing!");
        let activities=prompt("Do you participate in extracurricular activities, yes or no? : ");
        if(activities=="yes"){
            console.log("Wonderful!")
            let lead=prompt("Do you have any leadership roles, yes or no? : ");
            if(lead=="yes"){
                console.log("Admitted with Honors!")
            }
            else{
                console.log("Admitted.")
            }
        }
        else{
            console.log("Admitted on probation.")
        }
    }
    else{
        console.log("Rejected. - SAT score too low.")
    }
}
else{
    console.log("Rejected. - GPA score too low.")
}