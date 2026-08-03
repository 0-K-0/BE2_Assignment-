import mongoose, { model } from "mongoose";
import { CarModel } from "./car_model.js";
import dotenv from "dotenv"
import CarData from "./CarData.js"
dotenv.config()
//1 and 2
const connet_DB=async()=>{
    try{
await mongoose.connect(process.env.DB_URL)
console.log("Connected Into the DB")
await CarModel.deleteMany({})
console.log("cleared Previous Data")
await CarModel.insertMany(CarData)
console.log("data uploaded into db successfully")
    }
    catch(error){throw error}
}
connet_DB()
//3
const ReadAllCars=async()=>{
  try{  console.log(await CarModel.find({}))}
  catch(err){throw err}
  console.log("^3")
}
ReadAllCars()
//4
const ReadCarsByBrand=async(brand)=>{
const findAndRead=await CarModel.findOne({brand:brand})
console.log(findAndRead)
console.log("^4")
}
ReadCarsByBrand("Ford")
//5
const ReadCarsByColors=async(color)=>{
    const findAndRead=await CarModel.findOne({color:color})
    console.log(findAndRead)
    console.log('^5')
}
ReadCarsByColors("Black")
//6
const FindBymodelandUpdate=async(model,updated_price)=>{
    const findAndUpdate=await CarModel.findOneAndUpdate({model:model},{price:updated_price},{new:true})
    console.log(findAndUpdate)
    console.log("^6")
}
FindBymodelandUpdate("Corolla",2300000)
//7
const FindByModelAndUpdated_condition=async(model,updated_condition)=>{
    const findAndUpdate=await CarModel.findOneAndUpdate({model:model},{condition:updated_condition},{new:true})
    console.log(findAndUpdate)
    console.log("^7")
}
FindByModelAndUpdated_condition("Model S","Used")
//8
const FindByIdAndDelete=async(id)=>{
    const findAndDelete=await CarModel.findByIdAndDelete(id,{new:true})
    console.log("Deleted",findAndDelete)
        console.log("^8")

}
FindByIdAndDelete("6a5333994bac6faaeddf4fba")

//9
const findByCarBodyStyleAndDelete=async(body_style)=>{
    const findAndDelete=await CarModel.findOneAndDelete({bodyStyle:body_style},{new:true})
    console.log("Deleted",findAndDelete)
            console.log("^9")

}
findByCarBodyStyleAndDelete("Coupe")