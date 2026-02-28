function array() {

    let msr = new Array("banana","mango","apple","grapes");

    msr.push("ksrm");       // add
    msr.pop();             // remove last

    document.writeln(msr.indexOf("banana") + "<br>");

    msr.shift();           // remove first

    document.writeln(msr + "<br>");

    document.writeln(msr.includes("mango") + "<br>");
    document.writeln(msr.at(1) + "<br>");
    msr.unshift("kiwi");
    document.writeln("After unshift: " + msr + "<br>");

    // correct splice
    msr.splice(1, 0, "madhu");
    document.writeln(msr + "<br>");

    document.writeln(msr.join(", ") + "<br>");

    let a = [1,3];
    let b = [6,7];
    let c = a.concat(b);
    document.writeln(c + "<br>");

    document.writeln(msr.toString() + "<br>");

    // convert array to string then split
    let arr = msr.join(",").split(",");
    document.writeln(arr + "<br>");

    // reverse will now work
    msr.reverse();
    document.writeln(msr + "<br>");
    // slice()
    let part = msr.slice(1, 3);
    document.writeln("Slice(1,3): " + part + "<br>");
let text = "HELLO";
    let letters = Array.from(text);
    document.writeln("Array.from: " + letters + "<br>"); 

}