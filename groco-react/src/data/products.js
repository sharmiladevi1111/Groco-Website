// ===== IMAGE IMPORTS =====
import apple    from '../assets/apple.png'
import banana   from '../assets/banana.png'
import banana1  from '../assets/banana1.png'
import bitterguard from '../assets/bitterguard.png'
import brinjal from '../assets/brinjal.png'
import brocoli from '../assets/brocoli.png'
import butter from '../assets/butter.png'
import cabbage from '../assets/cabbage.png'
import carrot from '../assets/carrot.png'
import cauli from '../assets/cauli.png'
import cheese   from '../assets/cheese.png'
import chicken  from '../assets/chicken.png'
import chicken1 from '../assets/chicken1.png'
import chicken2 from '../assets/chicken2.png'
import chilli from '../assets/chilli.png'
import corn from '../assets/corn.png'
import crab from '../assets/crab.png'
import cucumber from '../assets/cucumber.png'
import curd     from '../assets/curd.png'
import dairy from '../assets/dairy.png'
import fish from '../assets/fish.png'
import greenapple from '../assets/greenapple.png'
import garlic from '../assets/garlic.png'
import ghee from '../assets/ghee.png'
import grapes   from '../assets/grapes.png'
import grocery  from '../assets/grocery.png'
import img1     from '../assets/img1.jpg'
import img2     from '../assets/img2.jpg'
import img3     from '../assets/img3.jpg'
import img4 from '../assets/img4.png'
import jackfruit from '../assets/jackfruit.png'
import lemons from '../assets/lemons.png'
import ladiefinger from '../assets/ladiefinger.png'
import mangoes from '../assets/mangoes.png'
import meat from '../assets/meat.png'
import meat1 from '../assets/meat1.png'
import meat2 from '../assets/meat2.png'
import milk from '../assets/milk.png'
import milk1 from '../assets/milk1.png'
import milkpowder from '../assets/milkpowder.png'
import onion from '../assets/onion.png'
import orange from '../assets/orange.png'
import panner from '../assets/panner.png'
import papaya from '../assets/papaya.png'
import pineapple from '../assets/pineapple.png'
import potato from '../assets/potato.png'
import prawn from '../assets/prawn.png'
import squidfish from '../assets/squidfish.png'
import tomatoes from '../assets/tomatoes.png'
import watermelon from '../assets/watermelon.png'
import yougurt from '../assets/yougurt.png'

export { grocery, img1, img2, img3 }

export const products = {
  vegetables: [
    { id:'v1', name:'Fresh Tomato',    price:8.99, img: tomatoes,     sub:'vegetables', rating:4 },
    { id:'v2', name:'Fresh Carrot',     price:8.99, img: carrot,     sub:'vegetables', rating:4 },
    { id:'v3', name:'Fresh Cauliflower',   price:8.99, img: cauli,     sub:'vegetables', rating:4 },
    { id:'v4', name:'Fresh Cucumber',  price:8.99, img: cucumber, sub:'vegetables', rating:4 },
    { id:'v5', name:'Fresh Broccoli',  price:8.99, img: brocoli,     sub:'vegetables', rating:4 },
    { id:'v6', name:'Fresh Chillies',    price:8.99, img: chilli,     sub:'vegetables', rating:4 },
    { id:'v7', name:'Fresh Potato',    price:8.99, img: potato,     sub:'vegetables', rating:5 },
    { id:'v8', name:'Fresh Cabbage',   price:8.99, img: cabbage, sub:'vegetables', rating:4 },
    { id:'v9', name:'Fresh Brinjal',   price:8.99, img: brinjal,     sub:'vegetables', rating:4 },
  ],
  fruits: [
    { id:'f1', name:'Fresh Grapes',      price:8.99, img: grapes,  sub:'fruits', rating:4 },
    { id:'f2', name:'Fresh Apple',       price:8.99, img: greenapple,   sub:'fruits', rating:5 },
    { id:'f3', name:'Fresh Banana',      price:8.99, img: banana,  sub:'fruits', rating:4 },
    { id:'f4', name:'Green Banana',      price:8.99, img: banana1, sub:'fruits', rating:4 },
    { id:'f5', name:'Fresh Apple Red',   price:8.99, img: apple,   sub:'fruits', rating:4 },
    { id:'f6', name:'Fresh Grapes Dark', price:8.99, img: grapes,  sub:'fruits', rating:5 },
    { id:'f7', name:'Fresh Mangoes',     price:9.99, img: mangoes,  sub:'fruits', rating:4 },
    { id:'f8', name:'Watermelon',       price:8.99, img: watermelon, sub:'fruits', rating:4 },
    { id:'f9', name:'Jackfruit',       price:8.99, img: jackfruit,   sub:'fruits', rating:4 },
  ],
  dairy: [
    { id:'d1', name:'Fresh CamelMilk',  price:8.99, img: milk, sub:'dairy', rating:4 },
    { id:'d2', name:'Fresh Curd',    price:8.99, img: curd,   sub:'dairy', rating:4 },
    { id:'d3', name:'Fresh Cheese',  price:8.99, img: cheese, sub:'dairy', rating:5 },
    { id:'d4', name:'Fresh Butter',   price:8.99, img: butter,   sub:'dairy', rating:4 },
    { id:'d5', name:'Fresh Milk',  price:8.99, img: milk1, sub:'dairy', rating:4 },
    { id:'d6', name:'Ghee',    price:8.99, img: ghee,   sub:'dairy', rating:4 },
    { id:'d7', name:'Milk Powder',  price:8.99, img: milkpowder, sub:'dairy', rating:4 },
    { id:'d8', name:'Fresh Yogurt',  price:8.99, img: yougurt,   sub:'dairy', rating:5 },
    { id:'d9', name:'Fresh Paneer',  price:8.99, img: panner, sub:'dairy', rating:4 },
  ],
  meat: [
    { id:'m1', name:'Whole Chicken',    price:8.99, img: chicken,  sub:'Fresh Meat', rating:4 },
    { id:'m2', name:'Chicken Drumstick',price:8.99, img: chicken1, sub:'Fresh Meat', rating:4 },
    { id:'m3', name:'Fresh Fish',   price:8.99, img: squidfish, sub:'Fresh Meat', rating:5 },
    { id:'m4', name:'Fresh Mutton',    price:8.99, img: meat1,  sub:'Fresh Meat', rating:4 },
    { id:'m5', name:'Fresh Fish',     price:8.99, img: fish, sub:'Fresh Meat', rating:4 },
    { id:'m6', name:'Fresh Crab',   price:8.99, img: crab, sub:'Fresh Meat', rating:4 },
    { id:'m7', name:'Chicken Breast',  price:8.99, img: chicken2,  sub:'Fresh Meat', rating:4 },
    { id:'m8', name:'Fresh Prawn',    price:9.99, img: prawn, sub:'Fresh Meat', rating:4 },
    { id:'m9', name:'Fresh Meat', price:9.99, img: meat, sub:'Fresh Meat', rating:5 },
  ],
}

export const allProducts = [
  ...products.vegetables,
  ...products.fruits,
  ...products.dairy,
  ...products.meat,
]

export const categories = [
  { id:'vegetables', label:'Fresh Vegetables', icon: img2,     discount:'Upto 45% Off' },
  { id:'dairy',      label:'Dairy Products',   icon: cheese,   discount:'Upto 45% Off' },
  { id:'fruits',     label:'Fresh Fruits',     icon: apple,    discount:'Upto 45% Off' },
  { id:'meat',       label:'Fresh Meats',      icon: chicken,  discount:'Upto 45% Off' },
]
