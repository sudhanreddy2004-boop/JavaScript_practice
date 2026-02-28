function check(){
    let strings="this is a string";
    //let len=strings.length;
    let l=strings.indexOf("string");
    document.writeln(l);
    let h=l.length;
    document.writeln(h);
    let s=strings.slice(l,h);
     
    let s1=strings.substring(l,h);
    let s2=strings.substr(l,h);
    alert(s2);
}