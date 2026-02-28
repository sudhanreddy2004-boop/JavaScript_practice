function log(){
    let user=document.getElementById("name").value;
    let pwd=document.getElementById("pass").value;
    if(user=="madhu" && pwd=="madhu2006"){
        document.writeln("login successful...!!");
    }
    else{
        document.writeln("login failed TRy again..!!");
    }
}