function test() {
    let paragraph = document.createElement("h1");
    paragraph.textContent = "hello js";
    document.getElementsByClassName("example")[0].appendChild(paragraph);

    let b = document.createElement("h2");
    b.textContent = "this is second one";
    document.getElementsByClassName("example")[0].appendChild(b);
}

function test2(){
    
}