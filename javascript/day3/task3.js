function day(){
    let a=Number(document.getElementById("num").value);
    switch (a) {
  case 1:
    alert("Monday");
    break;
  case 2:
    alert("Tuesday");
    break;
  case 3:
    alert("Wednesday");
    break;
  case 4:
    alert("Thursday");
    break;
  case 5:
    alert("Friday");
    break;
  case 6:
    alert("Saturday");
    break;
  case 7:
    alert("Sunday");
    break;
  default:
    alert("Invalid day");
}
}

function day1(){
    let a=Number(document.getElementById("num").value);
    if (a==1){
        document.writeln("monday");
    }
     else if (a==2){
        document.writeln("tuesday");
    }
    else if (a==3){
        document.writeln("wednesday");
    }
     else if (a==4){
        document.writeln("thursday");
    }
     else if (a==5){
        document.writeln("friday");
    }
     else if (a==6){
        document.writeln("saturday");
    }
     else if (a==7){
        document.writeln("sunday");
    }
    else{
        document.writeln("not valid");
    }
}