// ......1
function extractNumbers(str) {
    let result = [];
    for (let char of str) {
        if (!isNaN(char) && char !== " ") {
            result.push(Number(char));
        }
    }
    return result;
}

console.log(extractNumbers("a1fg5hj6")); // [1, 5, 6]


// ....2

function fibonacciDelayed(a = 0, b = 1) {
    console.log(a);

    if (a >= 144) return; 

    setTimeout(() => {
        fibonacciDelayed(b, a + b);
    }, 1000);
}

fibonacciDelayed();



// ....3
async function getProducts() {
    try {
        let response = await fetch("https://fakestoreapi.com/products");
        let data = await response.json();

        data.forEach(product => {
            console.log(product.title);
        });

    } catch (error) {
        console.error("Ошибка при получении данных:", error);
    }
}

getProducts();


// ....4

 const container = document.getElementById("buttons");

    container.addEventListener("click", (event) => {
        if (event.target.tagName === "BUTTON") {
            const color = event.target.innerText;
            document.body.style.backgroundColor = color;
        }
    });

// ....5

 const btn = document.getElementById("toggleBtn");
  const square = document.getElementById("square");

  btn.addEventListener("click", () => {
    if (square.style.display === "none") {
      square.style.display = "block";
      btn.textContent = " есть";
    } else {
      square.style.display = "none";
      btn.textContent = "нет";
    }
  });



  // ....6

  let count = 0;
  const counterEl = document.getElementById("counter");

  const interval = setInterval(() => {
    count++;
    counterEl.textContent = count;

    if (count >= 100) {
      clearInterval(interval); 
    }
  }, 1);