let sum = function () {
    let a = Number(document.getElementById("1").value);
    let b = Number(document.getElementById("2").value);
    let add = a + b;
    document.write("Sum = " + add + "<br>");
}

function arr() {
    let stu = ["madhu", "vishnu", "gouse", "lohith", "varun"];

    // Normal for loop
    document.write("<h3>Using for loop</h3>");
    for (let i = 0; i < stu.length; i++) {
        document.write(stu[i] + "<br>");
    }

    // for...of loop (values)
    document.write("<h3>Using for...of</h3>");
    for (let x of stu) {
        document.write(x + "<br>");
    }

    // for...in loop (index)
    document.write("<h3>Using for...in</h3>");
    for (let x in stu) {
        document.write(x + "<br>");
    }
}
