function fun(){
    let txt="madhusudhanreddy msr";
    document.writeln(txt.length);
    document.writeln("<br>" + txt.slice(0,4));
    document.writeln("<br>" + txt.substring(4,10));

    document.writeln("<br>" + txt.substr(4,10));
    document.writeln("<br>" + txt.replace("msr", "java"));

    let s=" msr, msr,mnr";
    document.writeln("<br>" + s.replaceAll("msr","madhu"));

    document.writeln("<br>" +txt.toUpperCase());
    document.writeln("<br>" +txt.toLowerCase());
    document.writeln("<br>" +txt.concat(" ",s));
      let tr="    msr   "
      document.writeln(tr.trim());
      document.writeln("<br>"+ tr.trimStart());
      document.writeln("<br>"+ tr.trimEnd());

      let num="8";
      document.writeln("<br>"+ num.padStart(3,1));
      document.writeln("<br>"+ num.padEnd(3,1));


      document.writeln("<br>"+ txt.charAt(1));



      
      document.writeln("<br>"+ txt.charCodeAt(1));


      let li="madhu,vishnu,viany,gouse,tarun";
      
      document.writeln("<br>"+ li.split(","));




}