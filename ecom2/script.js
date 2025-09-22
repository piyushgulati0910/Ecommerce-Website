let input = document.querySelector('input')
let btn = document.querySelector('button')
let main = document.querySelector('#main') 

fetch('https://dummyjson.com/products')
.then(res => res.json())
.then(json => displayproducts(json.products));


function displayproducts(products){
  main.innerHTML = "";
  for(let i = 0 ; i < products.length ; i++){
    let div = document.createElement('div')
    let h1 = document.createElement('h1')
    let p = document.createElement('p')
    let img = document.createElement('img')
    let button = document.createElement('button')

    h1.textContent = products[i].title;
    div.appendChild(h1);

    p.textContent = products[i].description;
    div.appendChild(p);

    img.src = products[i].thumbnail;
    div.appendChild(img);

    button.textContent = "Buy Now";
    div.appendChild(button);

    main.appendChild(div);
  }
}
