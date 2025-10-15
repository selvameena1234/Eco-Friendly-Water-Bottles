const shop = document.getElementById('shop')

let basket = JSON.parse(localStorage.getItem('data')) || []

let generateShop = () => {
  shop.innerHTML = shopItemsData.map((x) => {

    let { id, name, price, img, star } = x

    return `
          <div class='shop_item'  id='product-id-${id}'>
               <img src= '${img}' alt='' />
               <div class='product_info' >
                      <h5>${name}</h5>
                      <p  class='price'> <span>RS:</span> ${price} </p>
                      <p  class='star'> <span></span> ${star} </p>
                      <button onclick ="add_to_cart('${id}','${name}','${price}','${img}')">Add to Cart </button>
               </div>
           </div>  
    `

  }).join('');
}

let add_to_cart = (id, name, price, img) => {

  basket.push({
    id: id,
    item: 1,
    name: name,
    price: price,
    img: img,
    star: "★★★★☆",
  })

  localStorage.setItem('data', JSON.stringify(basket))


  calculate()
  window.location.href = "cart.html";
}

let calculate = () => {
  let cart_icon = document.getElementById('cart_amount')
  let cart_amount = basket.length

  cart_icon.innerHTML = cart_amount
}


calculate()
generateShop()