import{createCustomer, getId, customerList, depositingMoney, withdrawingMoney, getPositivEmaount, shouCustomer} from './functions.js'
import { keyInSelect } from 'readline-sync';
function shouBankMenu(){
    let corectChoice;
    console.log("Welcome to your bank account.\n ")
    while (corectChoice !== 0){
        const arr =['Creatr Customer', 'Show Customer', 'Deposit', 'Withdraw', 'Search Customer', 'Close Account', 'Show Statistics']
        const choice = keyInSelect(arr, "Please enter your selection  :")
        corectChoice = choice+1
        console.log(corectChoice)
        if (corectChoice === 1){
            createCustomer()
        }else if (corectChoice === 2){
            for (const item of customerList){
                console.log(`id: ${item.id} name ${item.name} balance ${item.balance} value ${item.value} type${item.type} status ${item.status}`)
            }
            console.log(customerList)
        }else if (corectChoice === 3){
            const user = getId()
            if (user && user.status === true){
                const emaont = getPositivEmaount()
                depositingMoney(user, emaont)
            }
            


        }else if (corectChoice === 4){
            const user = getId()
            console.log(user)
            
            
            if (user && user.status === true){
                const balance = user.balance
                const emaont = 0;
                    while (balance > emaont){
                        const emaont =  getPositivEmaount()
                        if (balance > emaont){
                            withdrawingMoney(user, emaont)
                            console.log("Withdraw completed successfully")
                            break
                        }
                        }  
                        }  
                    
                

        }else if (corectChoice === 5){
            shouCustomer()

        }else if (corectChoice === 6){
            const user = getId()
            for (const c of customerList){
                if (c === user){
                    c.status = !c.status
                    console.log("Account closed successfully") 
                    
                }
                    }
        }else if (corectChoice === 7){
            const active = customerList.filter(c => c.status === true)
            const totalMany = customerList.reduce((sum, t) => sum + t.balance, 0)
            const average = customerList.length > 0 ? totalMany / customerList.length : 0
            const highestBalance = Math.max(...customerList.map(c => c.balance))
            console.log(`===== Statistics =====\nTotal Customers:${customerList.length} \nActive Accounts:${active}\nTotal Money:${totalMany}\n Average Balance: ${average}\nHighest Balance: ${highestBalance}`)
              
        }else if (corectChoice === 0){
            
    }
}
}

shouBankMenu()
