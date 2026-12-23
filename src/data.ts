export type OrderStatus = 'Awaiting Stock Confirmation'|'Processing'|'Delivery Date Confirmed'|'Ready for Dispatch'|'Shipped'|'Out for Delivery'|'Delivered'|'Cancelled';
export type PaymentStatus = 'Pending'|'Paid'|'Failed'|'Refund Initiated'|'Refunded';
export type Product = {id:string;name:string;description:string;price:number;image:string;tag:string};
export type OrderItem = {productId:string;name:string;quantity:number;price:number};
export type Order = {id:string;customer:{name:string;phone:string;email:string;address:string;city:string;state:string;pin:string};items:OrderItem[];total:number;paymentMethod:'Online'|'Cash on Delivery';paymentStatus:PaymentStatus;status:OrderStatus;createdAt:string;expectedDate?:string;carrier?:string;tracking?:string;shippedAt?:string;shippingNote?:string;customerNote?:string};
export const products:Product[]=[
 {id:'masala',name:'Masala Chai Premix',description:'A warming blend of hand-crushed spices, robust tea and creamy sweetness.',price:349,image:'/assets/chai-masala.webp',tag:'BESTSELLER'},
 {id:'ginger',name:'Ginger Chai Premix',description:'Bright, soothing ginger notes meet a full-bodied Assam tea.',price:329,image:'/assets/chai-ginger.webp',tag:'A LITTLE ZING'},
 {id:'elaichi',name:'Elaichi Chai Premix',description:'Fragrant green cardamom makes every cup feel like a small celebration.',price:369,image:'/assets/chai-elaichi.webp',tag:'AROMATIC'},
 {id:'classic',name:'Classic Chai Premix',description:'The comfort of a perfectly balanced, everyday Indian milk chai.',price:299,image:'/assets/chai-classic.webp',tag:'EVERYDAY FAVOURITE'}
];
const KEY='zatpat_orders_v1';
function demoOrders():Order[]{
 const now=Date.now();const day=(n:number)=>new Date(now-n*86400000).toISOString();
 return [
  {id:'ZC-2026-284731',customer:{name:'Aarav Mehta',phone:'9876543210',email:'aarav.mehta@example.com',address:'Flat 4B, Gulmohar Residency, Baner Road',city:'Pune',state:'Maharashtra',pin:'411045'},items:[{productId:'masala',name:'Masala Chai Premix',quantity:2,price:349},{productId:'elaichi',name:'Elaichi Chai Premix',quantity:1,price:369}],total:1067,paymentMethod:'Cash on Delivery',paymentStatus:'Pending',status:'Awaiting Stock Confirmation',createdAt:day(0)},
  {id:'ZC-2026-196452',customer:{name:'Nisha Kulkarni',phone:'9123456780',email:'nisha.k@example.com',address:'12, Lake View Apartments, Indiranagar',city:'Bengaluru',state:'Karnataka',pin:'560038'},items:[{productId:'ginger',name:'Ginger Chai Premix',quantity:2,price:329}],total:658,paymentMethod:'Online',paymentStatus:'Pending',status:'Shipped',createdAt:day(1),expectedDate:new Date(now+2*86400000).toISOString().slice(0,10),carrier:'Prince Transportation',tracking:'PT-84219637',shippedAt:day(0).slice(0,10),shippingNote:'Handle with care'},
  {id:'ZC-2026-085319',customer:{name:'Rohan Shah',phone:'9988776655',email:'rohan.shah@example.com',address:'B-10, Shanti Nagar',city:'Mumbai',state:'Maharashtra',pin:'400050'},items:[{productId:'classic',name:'Classic Chai Premix',quantity:3,price:299}],total:897,paymentMethod:'Cash on Delivery',paymentStatus:'Paid',status:'Delivered',createdAt:day(4),expectedDate:day(1).slice(0,10),carrier:'Sarthak Transportation Service',tracking:'STS-7019552',shippedAt:day(3).slice(0,10)}
 ];
}
export function getOrders():Order[]{try{const stored=localStorage.getItem(KEY);if(stored)return JSON.parse(stored);const demo=demoOrders();localStorage.setItem(KEY,JSON.stringify(demo));return demo}catch{return []}}
export function saveOrder(order:Order){const all=[order,...getOrders()];localStorage.setItem(KEY,JSON.stringify(all));window.dispatchEvent(new Event('orders-changed'));return order}
export function updateOrder(id:string,patch:Partial<Order>){const all=getOrders().map(o=>o.id===id?{...o,...patch}:o);localStorage.setItem(KEY,JSON.stringify(all));window.dispatchEvent(new Event('orders-changed'));}
export const money=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
