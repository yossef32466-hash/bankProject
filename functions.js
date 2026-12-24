import {question, questionFloat, keyInSelect, questionInt} from 'readline-sync'
import fs from 'fs';
function createGenerateId(){
    let id = 1;
   
    return () => id++
}
const genrateId = createGenerateId()
export let customerList = []
export function createCustomer(){
    const name = getValidName()
    const balance = getValidBalance()
    const value =  getValidValue()
    const type = getAccountType()
    // customerList.push({ id: genrateId(), name, balance, value, type, "status": true})
    // console.log("Customer created successfully")
    readFileFromDataBank({ id: genrateId(), name, balance, value, type, "status": true})

}




function getValidName(){
    let name;
    while (!(name)){
        name = question("Enter your name  :\n").trim().toLowerCase()
    }
    return name
}


function getValidBalance(){
    let balance;
    while (!balance || balance < 0){
        balance = questionFloat("Enter your balance   :\n")
    }
    return balance
}

function getValidValue(){
    let value;
    while (! value || value < 0){
        value = questionFloat("Enter the positive value   :\n")
    }
    return value
}

function getAccountType(){
    const arr = ['Regular', 'Premium', 'Student']
    const choice = keyInSelect(arr, 'Enter your choice')
    const corectChoice = choice+1
    return arr[corectChoice]
}



export function getId() {
  while (true) {
    const choice = questionInt("Enter your id, or 0 to exit\n");
    console.log("choice:", choice, "type:", typeof choice);
    if (choice === 0) {
      return false;
    }
    
    const customer = customerList.find((c) => c.id === choice);
    
    if (customer !== undefined) {
        
      return customer;
    }

    console.log("ID not found, try again");
  }
}

export function depositingMoney(user, emaont){
    for (const c of customerList){
        if (c === user){
            c.balance = c.balance + emaont
            return true
        }
    }
}
export function getPositivEmaount(){
    let choice = 0;
    while (choice < 1 ){
        choice = questionInt("How much money?\n")
    }
    return choice
}

export function withdrawingMoney(user, emaont){
    for (const c of customerList){
        if (c === user){
            c.balance = c.balance - emaont
            return true
        }
    }

}
function getValidNameOrId(){
    const choise = keyInSelect(["You can view your account details by name",  "or by ID."])
    const correctChoise = choise + 1
    while(correctChoise !== 0){
        console.log(correctChoise)
        if (correctChoise == 1){
            return "name";
        }else if (correctChoise == 2){
            return "id"
        }

    }
    return false
}



export function shouCustomer(){
    const choise = getValidNameOrId()
    if(choise === false) return choise;
    if (choise === "id"){
        const id = questionInt("Enter your id");
        const customer = customerList.find((c) => c.id === id);
        if (customer !== undefined) {
            console.log(c)
        }
    }else if(choise === "name"){
        const name = question("Enter your name").trim().toLowerCase();
        const customer = customerList.find((c) => c.name === name);
        if (customer !== undefined) {
            console.log(c)
        }
        

        }
    else console.log("The customer not exsist")
    }

// const fs = require('fs').promises;

async function readFileFromDataBank() {
  try {
    const data = await fs.readFile("dataBank.json", 'utf8');
    console.log('File content:', data);
  } catch (err) {
    console.error('Error reading file:', err);
  }
}
async function writeFileToDataBank(data){
  try {
    await fs.writeFile('data.json', JSON.stringify(data, null, 2), 'utf8');

    console.log('Files created successfully');
  } catch (err) {
    console.error('Error writing files:', err);
  }
}

// writeFileExample();






















// // Or with util.promisify (Node.js 8.0.0+)
// const { promisify } = require('util');
// const readFileAsync = promisify(require('fs').readFile);

// async function readWithPromisify() {
//   try {
//     const data = await readFileAsync('myfile.txt', 'utf8');
//     console.log(data);
//   } catch (err) {
//     console.error(err);
//   }
// }

// readWithPromisify();

// export function writeToDataBank(){
        

//     }