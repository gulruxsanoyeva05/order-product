let ordersDiv=document.getElementById("ordersDiv")
let productsDiv=document.getElementById("productsDiv")
let ordersbtn=document.getElementById("ordersbtn")
let productsbtn=document.getElementById("productsbtn")
let productsidebar=document.getElementById("productsidebar")
let productsTable=document.getElementById("productsTable")
let ordersSidebar=document.getElementById("ordersSidebar")
let ordersTable=document.getElementById("ordersTable")

// inputs
let productInput=document.getElementById("productInput")
let priceInput=document.getElementById("priceInput")
let costumer=document.getElementById("costumer")
let phone=document.getElementById("phone")
let ordersselect=document.getElementById("ordersselect")
let count=document.getElementById("count")

let isEditProduct=-1
let isEditOrder = -1;

function handleOrders(){
    ordersDiv.style.display="block"
    productsDiv.style.display="none"
    ordersbtn.style.backgroundColor="red"

}
function handleProducts(){
    productsDiv.style.display="block"
    ordersDiv.style.display="none"
    productsbtn.style.backgroundColor="green"
}
function productsSubmitBtn(){
    productsidebar.style.display="block"
}

function handleSubmitClose(){
      productsidebar.style.display="none"
      productInput.value=""
      priceInput.value=""
}
function handleSubmitSaved(){
    let products = JSON.parse(localStorage.getItem("products")) 
    if(products==null){
        products=[]
    }
    let obj={
        name:productInput.value,
        price:priceInput.value
    }
    if(isEditProduct==-1){
         products.push(obj)
    }else{
        products[isEditProduct]=obj
    }
   
    localStorage.setItem("products", JSON.stringify(products));
    isEditProduct=-1
    handleSubmitClose()
    handleDrawProducts()
}
function handleDrawProducts(){
    let products = JSON.parse(localStorage.getItem("products")) || []
    productsTable.innerHTML=""
    products.forEach((item, index) =>{
        productsTable.innerHTML+=`
         <tr>
                                <td> ${index+1}</td>
                                <td> ${item.name}</td>
                                <td>${item.price} </td>
                                     <td>
          <button onclick="editProducts(${index})"> <i class="fa-solid fa-pencil"></i></button>
          <button onclick="deleteProducts(${index})"> <i class="fa-solid fa-trash"></i></button>
        </td>
                            </tr>
        `
    })
    
}
function deleteProducts (index){
    let products = JSON.parse(localStorage.getItem("products")) 
    products.splice(index, 1)
    localStorage.setItem("products", JSON.stringify(products));
    handleDrawProducts()


}
function editProducts(index){
    let products = JSON.parse(localStorage.getItem("products")) 
    productInput.value = products[index].name;
    priceInput.value = products[index].price;
    isEditProduct = index;
    submitBtn.style.display = "block"; 
}

handleDrawProducts()

function ordersSubmitBtn(){
    ordersSidebar.style.display="block"

    let products = JSON.parse(localStorage.getItem("products")) || []
    ordersselect.innerHTML=" <option disabled hidden selected>Mahsulotni tanlang</option>"
    
    products.forEach((item, index) =>{
        ordersselect.innerHTML+=`
          <option value="${item.name}">
                ${item.name} - ${item.price}
            </option>
        `
    })
}
function handleOrdersClose(){
    ordersSidebar.style.display="none"
    costumer.value=""
    phone.value=""
    ordersselect.value=""
    count.value=""
}
function handleOrdersSaved(){
    let orders = JSON.parse(localStorage.getItem("orders"))

    if(orders==null){
        orders=[]
    }
    let obj={
        costumer:costumer.value,
        phone:phone.value,
        ordersselect:ordersselect.value,
        count:count.value
    }
    if(isEditOrder==-1){
         orders.push(obj)
    }else{
        orders[isEditOrder]=obj
    }
   
    localStorage.setItem("orders", JSON.stringify(orders));
    isEditOrder=-1
    handleOrdersClose()
    handleDrawOrders()
}
function handleDrawOrders(){
    let orders = JSON.parse(localStorage.getItem("orders"))
    ordersTable.innerHTML=""
    orders.forEach((item, index) =>{
        ordersTable.innerHTML+=`
         <tr>
                                <td> ${index+1}</td>
                                <td> ${item.costumer}</td>
                                <td>${item.phone} </td>
                                <td>${item.ordersselect} </td>
                                <td>${item.count} </td>
   
                            </tr>
        `
    })
    
}
handleDrawOrders()