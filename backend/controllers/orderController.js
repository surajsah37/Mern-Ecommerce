import mongoose from "mongoose";
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
// gateway instilze
import Stripe from "stripe";
const stripe=new Stripe(process.env.STRIPE_SECRET_KEY)
// global variable
const currency='inr'
const deliveryCharge=10
//-------------------------Placing order using Cash on Deliviery

const placeOrder = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        const orderData = {
            userId,
            address,
            items,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }
        const newOrder= new orderModel(orderData)
        await newOrder.save();
        await userModel.findByIdAndUpdate(userId,{cartData:{}})
        res.json({success:true, message:'order Placed'})
        
    } catch (err) {
            console.log(err);
            res.json({
                success:false,
                message:err.message
            })
    }
}


//-------------------------Placing order using Strip Method----------------------------------

const placeOrderStripe = async (req, res) => {
try{
    const { userId, items, amount, address } = req.body;
    const origin = req.headers.origin || "http://localhost:3000";
    const orderData = {
        userId,
        address,
        items,
        amount,
        paymentMethod: "Stripe",
        payment: false,
        date: Date.now()
    }
    const newOrder= new orderModel(orderData)
    await newOrder.save();

    const line_items=items.map((item)=>({
        price_data:{
            currency:currency,
            product_data:{
                name:item.name
            },
            unit_amount: item.price*100
        },
        quantity:item.quantity
    }))

    line_items.push({
        price_data:{
            currency:currency,
            product_data:{
                name:'Delivery Charges'
            },
            unit_amount:deliveryCharge*100
        },
        quantity:1
    })

    const session=await stripe.checkout.sessions.create({
        success_url:`${origin}/verify?success=true&orderId=${newOrder._id}`,
        cancel_url:`${origin}/verify?success=false&orderId=${newOrder._id}`,
        line_items,
        mode:'payment'
    })

    res.json({success: true,session_url:session.url})

}catch(err){

}
}


//-------------------------Placing order using Razorpay--------------------------

const placeOrderRazorpay = async (req, res) => {

}

//-------------------------All order for admin pannel--------------------------

const allOrders = async (req, res) => {
        try{

            const orders=await orderModel.find({});
            res.json({success:true, orders})

        }catch(err){

        console.log(err);
        res.json({
            success:false,
            message:err.message
        })


    }
}


//-------------------------User Order--------------------------

const userOrders = async (req, res) => {
        
    try{
        const {userId}=req.body;
        const orders=await orderModel.find({userId})
        res.json({success:true,orders})
    }catch(err){

        console.log(err);
        res.json({
            success:false,
            message:err.message
        })


    }
}


//-------------------update order status-------------------

const updateStauts = async (req, res) => {

    try{
        const {orderId,status}=req.body;
        await orderModel.findByIdAndUpdate(orderId,{status});
        res.json({success:true, message:'Status updated'})

    }catch(err){
        console.log(err);

        res.json({
            success:false,
            message:err.message
        })
    }
}

export { placeOrder, placeOrderStripe, placeOrderRazorpay, allOrders, userOrders, updateStauts }