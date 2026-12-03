const PokeBalls = [
    {name: "poke ball",//1
        category: "Standard",
        price: 1,
        desc: "a ball you throw at Pokemon to catch them",
        stock: 20,
        img: "pokeball.webp"
    },
    {name: "great ball",//2
        category: "Standard",
        price: 10,
        desc: "a more succesful pokeball",
        stock: 20,
        img: "greatball.webp"
    },
    {name: "ultra ball",//3
        category: "Standard",
        price: 100,
        desc: "a very successful pokeball",
        stock: 20,
        img: "ultraball.webp"
    },
    {name: "master ball",//4
        category: "Guaranteed",
        price: 1000,
        desc: "a 100% successful pokeball",
        stock: 20,
        img: "masterball.webp"
    },
    {name: "quick ball",//5
        category: "Time",
        price: 5,
        desc: "a pokeball that works best as your first move",
        stock: 20,
        img: "quickball.webp"
    },
    {name: "timer ball",//6
        category: "Time",
        price: 5,
        desc: "a pokeball that works better the longer the battle",
        stock: 20,
        img: "timerball.webp"
    },
    {name: "fast ball",//7
        category: "Time",
        price: 5,
        desc: "a pokeball for pokemon whom will flee fast",
        stock: 20,
        img: "fastball.webp"
    },
    {name: "heal ball",//8
        category: "Comfort",
        price: 15,
        desc: "a pokeball that fully heals the captured pokemon",
        stock: 20,
        img: "healball.webp"
    },
    {name: "friend ball",//9
        category: "Comfort",
        price: 15,
        desc: "a pokeball that increases base friendship",
        stock: 20,
        img: "friendball.webp"
    },
    {name: "luxury ball",//10
        category: "Comfort",
        price: 15,
        desc: "a pokeball that increases rate of friendship gained over time",
        stock: 20,
        img: "luxuryball.webp"
    },
    {name: "dusk ball",//11
        category: "Environment",
        price: 5,
        desc: "a pokeball that works better in the dark",
        stock: 20,
        img: "duskball.webp"
    },
    {name: "dive ball",//12
        category: "Environment",
        price: 5,
        desc: "a pokeball that works better on water or underwater pokemon",
        stock: 20,
        img: "diveball.webp"
    },
    {name: "net ball",//13
        category: "Environment",
        price: 5,
        desc: "a pokeball that works better on bug and water types",
        stock: 20,
        img: "netball.webp"
    },
    {name: "lure ball",//14
        category: "Environment",
        price: 5,
        desc: "a pokeball for pokemon caught while fishing",
        stock: 20,
        img: "lureball.webp"
    },
    {name: "dream ball",//15
        category: "Statistic",
        price: 5,
        desc: "a pokeball that works better on the drowsy",
        stock: 20,
        img: "dreamball.webp"
    },
    {name: "nest ball",//16
        category: "Statistic",
        price: 5,
        desc: "a pokeball that works better on low-level pokemon",
        stock: 20,
        img: "nestball.webp"
    },
    {name: "level ball",//17
        category: "Statistic",
        price: 5,
        desc: "a pokeball that works better the higher the level",
        stock: 20,
        img: "levelball.webp"
    },
    {name: "heavy ball",//18
        category: "Species",
        price: 10,
        desc: "a pokeball that works better the heavier the pokemon",
        stock: 20,
        img: "heavyball.webp"
    },
    {name: "repeat ball",//19
        category: "Species",
        price: 10,
        desc: "a pokeball that works better on species you've caught before",
        stock: 20,
        img: "repeatball.webp"
    },
    {name: "beast ball",//20
        category: "Species",
        price: 500,
        desc: "a pokeball  that works better on ultra-beasts",
        stock: 20,
        img: "beastball.webp"
    },
]
const categories =
{
    standa:{name: "Standard", balls: PokeBalls.filter(ball=>ball.category === "Standard")},
    guaran:{name: "Guaranteed", balls: PokeBalls.filter(ball=>ball.category === "Guaranteed")},
    time:{name: "Time", balls: PokeBalls.filter(ball=>ball.category === "Time")},
    comfort:{name: "Comfort", balls: PokeBalls.filter(ball=>ball.category === "Comfort")},
    enviro:{name: "Environment", balls: PokeBalls.filter(ball=>ball.category === "Environment")},
    stat:{name: "Statistic", balls: PokeBalls.filter(ball=>ball.category === "Statistic")},
    species:{name: "Species", balls: PokeBalls.filter(ball=>ball.category === "Species")},
}

function sort(kategori)
{
    console.log(`${kategori.name}:`)
    kategori.balls.forEach(ball => 
    {
        if (ball.name)
            console.log(ball.name);
        else
            console.log("[Error: No Name]");
    });
}
/* sort(categories.standa)
sort(categories.guaran)
sort(categories.time)
sort(categories.comfort)
sort(categories.enviro)
sort(categories.stat)
sort(categories.species) */

class Cart{
    constructor()
    {
        this.content={};
        this.amount=0;
        this.total=0;
    }
    add(item)
    {
        if(item.stock<=0)
        {
            console.log("Ran out");
        }
        else if (this.content[item.name])
        {
            this.content[item.name]["qty"]++;
            this.content[item.name]["total"]+=this.content[item.name]["price"];
            this.content[item.name]["stock"]--;
            this.amount++;
            this.total+=this.content[item.name]["price"];
            cject(item);
        }
        else
        {
            this.content[item.name]=item;
            this.content[item.name]["qty"]=1;
            this.content[item.name]["total"]=this.content[item.name]["price"];
            this.content[item.name]["stock"]--;
            this.amount++;
            this.total+=this.content[item.name]["price"];
            cject(item);
        }
    }
    sbt(item)
    {
        if (this.content[item.name])
        {
            this.content[item.name]["qty"]--;
            this.content[item.name]["total"]-=this.content[item.name]["price"];
            this.content[item.name]["stock"]++;
            this.content["amount"]--;
            this.content["total"]-=this.content[item.name]["price"];
        }
        else
        {
            console.log("ERROR: Item not found!")
        }
    }
    show()
    {
        const sum = (key) =>
        Object.values(this.content).reduce((all, item) =>
            typeof item[key] === "number" ? all + item[key] : all, 0);
        const amount = sum("qty");
        const total = sum("total");
        console.log("Cart: ",this.content)
    }
}

const cart = new Cart();
/* const cart2 = new Cart(); */

cart.add(PokeBalls[1]);
cart.add(PokeBalls[1]);
cart.show();

function inject(item){
    const container = document.querySelector(".container");
    container.insertAdjacentHTML(
    "beforeend",
    `<button class="box" data-category="${item.category}">
        <h1 class="name">${item.name}</h1>
        <h3 class="category">${item.category}</h3>
        <p class="desc">${item.desc}</p>
        <p class="price">$${item.price}</p>
        <img class="img" src="images/${item.img}" alt=${item.img}>
        <span class="stock"> Remaining: ${item.stock}</span>
    </button>`
    );
}
PokeBalls.forEach(ball=>inject(ball));
function filCa(category) {
  document.querySelectorAll(".box").forEach((box) => {
    let boCa = box.getAttribute("data-category");
    if (category === boCa || category === "all") {
      box.style.display = "";
    } else {
      box.style.display = "none";
    }
  });
}
  
const pk = document.querySelector(".pk")
const st = document.querySelector(".st")
const gu = document.querySelector(".gu")
const tm = document.querySelector(".tm")
const cf = document.querySelector(".cf")
const ev = document.querySelector(".ev")
const sc = document.querySelector(".sc")
const sp = document.querySelector(".sp")
pk.addEventListener("click", () => {filCa("all");});
st.addEventListener("click", () => {filCa("Standard");});
gu.addEventListener("click", () => {filCa("Guaranteed");});
tm.addEventListener("click", () => {filCa("Time");});
cf.addEventListener("click", () => {filCa("Comfort");});
ev.addEventListener("click", () => {filCa("Environment");});
sc.addEventListener("click", () => {filCa("Statistic");});
sp.addEventListener("click", () => {filCa("Species");});

function cject(item){
    const kars = document.querySelector(".cart")
    const ite = [...kars.querySelectorAll(".item")].find(e => e.dataset.category === item.name);
    if (ite){
        ite.querySelector(".qty").textContent = `Amount: ${item.qty}`;
        ite.querySelector(".ttl").textContent = `$${item.total}`;
        return;}
    kars.insertAdjacentHTML(
        "beforeend",
        `<div class="item" data-category="${item.name}">
            <span class="name">${item.name}</span>
            <button class="remove"> X </button>
            <p class="qty">${item.qty}</p>
            <p class="ttl">$${item.total}</p>
        </div>`);
    };
function upstock(item){
        document.querySelectorAll(".box").forEach(box => {
        if (box.querySelector(".name").textContent === item.name){
            box.querySelector(".stock").textContent = ` Remaining: ${item.stock}`;
                item.stock <= 0 ? "Ran Out" : ` Remaining: ${item.stock}`;
        }
    });
}
const bx = document.querySelectorAll(".box");
bx.forEach(box => box.addEventListener("click",() =>
  {const ball = PokeBalls.find(b => b.name === box.querySelector(".name").textContent);
  cart.add(ball);
  tomount();
  upstock(ball);
  }));

function remove(item){
    const kars = document.querySelector(".cart");
    const ite = [...kars.querySelectorAll(".item")]
        .find(e => e.dataset.category === item.name);
    if (!ite) return;

    cart.sbt(item);

    if (item.qty <= 0){
        ite.remove();
        delete cart.content[item.name];
    } else {
        ite.querySelector(".qty").textContent = `Amount: ${item.qty}`;
        ite.querySelector(".ttl").textContent = `$${item.total}`;
    }
    tomount();
    upstock(item);
}
document.querySelector(".cart").addEventListener("click", (e) => {
    if (!e.target.classList.contains("remove")) return;
    const name = e.target.parentElement.dataset.category;
    remove(cart.content[name]);
});

const coupons = {"1":0.2,"shihtzu": 0.9, "pokefan": 0.75, "NidAuraGod": 10};
function tomount()
{
    const qtl = document.querySelector(".qtl");
    cart.show();
    document.querySelector("form").addEventListener
    ("submit", function(event)
        {
          event.preventDefault();
          let inp = document.querySelector("#coupon");
          if (inp.value==="")
          {
            qtl.textContent = `Amount: ${cart.amount} | Total: $${cart.total}`;
          }
          else
          {
            console.log(inp.value);
            let val = inp.value ?? 1;
            let discount = coupons[input.value] ?? 1;
            qtl.textContent = `Amount: ${cart.amount} | Subtotal: $${cart.total} | Discount: ${discount}% | Total: $${cart.total * discount}`;
          }
        }
    );
    let inp = document.querySelector("#coupon");
          inp.value=""
          console.log(inp.value);
          let val = inp.value ?? 1;
    qtl.textContent = `Amount: ${cart.amount} | Subtotal: $${cart.total} | Discount: ${100 - 100}% | Total: $${cart.total * (100/100)}`;
}

tomount();

/* input.value = "";
discount = coupons[input.value] ?? 1; */
tomount();

/* document.querySelector("form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.querySelector("#coupon");
    discount = coupons[input.value] || 1;
    input.value = "";
}); */