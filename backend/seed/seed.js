const mongoose = require("mongoose");
require("dotenv").config();

const Company = require("../models/Company");

mongoose.connect(process.env.MONGO_URI);

const companies = [
{
companyName:"Tesla, Inc.",
industry:"Automotive / EV",
employees:140000,
country:"United States",
city:"Austin"
},
{
companyName:"Google LLC",
industry:"Technology / Internet",
employees:182000,
country:"United States",
city:"Mountain View"
},
{
companyName:"Amazon.com, Inc.",
industry:"E-commerce / Cloud",
employees:1500000,
country:"United States",
city:"Seattle"
},
{
companyName:"Microsoft Corp.",
industry:"Software / Cloud",
employees:221000,
country:"United States",
city:"Redmond"
},
{
companyName:"Apple Inc.",
industry:"Consumer Electronics",
employees:164000,
country:"United States",
city:"Cupertino"
},
{
companyName:"Samsung Electronics",
industry:"Electronics / Semicon",
employees:270000,
country:"South Korea",
city:"Suwon"
},
{
companyName:"Toyota Motor Corp.",
industry:"Automotive",
employees:375000,
country:"Japan",
city:"Toyota City"
},
{
companyName:"Siemens AG",
industry:"Industrial Technology",
employees:320000,
country:"Germany",
city:"Munich"
},
{
companyName:"Accenture plc",
industry:"Consulting / IT Services",
employees:750000,
country:"Ireland",
city:"Dublin"
},
{
companyName:"Infosys Limited",
industry:"IT Services / Consulting",
employees:250000,
country:"India",
city:"Bengaluru"
}
];

async function seedData() {
  try {
    await Company.deleteMany();
    await Company.insertMany(companies);

    console.log("Data Inserted Successfully");
    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seedData();