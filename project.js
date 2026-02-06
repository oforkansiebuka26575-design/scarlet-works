function showTime() {
            let now = new Date();
            let time = now.toLocaleTimeString();
            document.getElementById("time").textContent = time;
        }

        showTime();
        setInterval(showTime, 1000);

 let displyPl = document.getElementById("disply-pl");
 
  let homeCount = 0;

  function add1() {
    homeCount += 1;
    displyPl.innerText = homeCount;
  }

  function add2() {
    homeCount += 2;
    displyPl.innerText = homeCount;
  }

  function add3() {
    homeCount += 3;
    displyPl.innerText = homeCount;
  }

  let displyEl = document.getElementById("disply-el");
  let gCount = 0;

  function addg1() {
    gCount = gCount + 1;
    displyEl.innerText = gCount;
  }

   function addg2() {
    gCount = gCount + 2;
    displyEl.innerText = gCount;
  }

   function addg3() {
    gCount = gCount + 3;
    displyEl.innerText = gCount;
  }

  function reset() {
    homeCount = 0;
    gCount = 0;
    displyPl.textContent = homeCount;
    displyEl.textContent = gCount;

  }
