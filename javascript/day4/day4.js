function Greater(){
    let marks=[10,20,30,40]
    let num=marks.filter((a)=>a%2==0);
    document.writeln(num +" <br>");
    let num1=marks.map((a)=>a*2);
    document.writeln(num1);
}