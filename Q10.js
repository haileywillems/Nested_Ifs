//calculate hotel room price

const prompt = require('prompt-sync')();

let roomPrice=100

let roomType = prompt("Is your room type standard, deluxe, or suite? : ");

if(roomType=="standard" || roomType=="deluxe" || roomType=="suite"){
    if(roomType=="standard"){
        console.log("The base price for this room is $" + roomPrice);
    }
    if(roomType=="deluxe"){
        roomPrice+=50;
        console.log("The base price for this room is $ " + roomPrice);
    }
    if(roomType=="deluxe"){
        roomPrice+=150;
    }
}
else{
    console.log("Invalid room type.");
}

//new check

let season =prompt("Is it peak, regular, or off-peak season? : ");

if(season=="peak" || season=="regular" || season=="off-peak"){
    if(season=="peak"){
        roomPrice+=roomPrice*0.5;
        console.log("The price for your room is now $" + roomPrice);
    }
    if(season=="regular"){
        console.log("The price for your room is still $" + roomPrice);
    }
    if(season=="off-peak"){
        roomPrice-=roomPrice*0.2;
        console.log("The price for your room is now $" + roomPrice)
    }
}
else{
    console.log("Invalid Season.")
}

//new check

let loyaltyStatus=prompt("Is your loyalty status none, silver, gold, or platinum? : ");

if(loyaltyStatus=="none" || loyaltyStatus=="silver" || loyaltyStatus=="gold" || loyaltyStatus=="platinum"){
    if(loyaltyStatus=="none"){
        console.log("Your total for the room is now $" + roomPrice)
    }
    if(loyaltyStatus=="silver"){
        console.log("You get free breakfast!")
    }
    if(loyaltyStatus=="gold"){
        console.log("Free Breakfast and room upgrade!")
    }
    if(loyaltyStatus=="platinum"){
        roomPrice-=roomPrice*0.1
        console.log("You get a free breakfast, free parking, and your new total is $" + roomPrice)
    }
}
else{
    console.log("Invalid Loyalty Status.")
}

let nights=prompt("How many nights are you staying? : ");

if(nights>=7){
    if(night>=14){
        roomPrice-=roomPrice*0.25
        console.log("Your total is $" + roomPrice*nights)
    }
    if(nights>=7){
        roomPrice-=roomPrice*0.15
        console.log("Your total is $" + roomPrice*nights)
    }
}
else{
    console.log("Your total is $" + roomPrice*nights)
}