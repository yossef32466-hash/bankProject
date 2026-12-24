function makeCounter() {
  let count = 0;
  return {inc: () => ++count,
     get : () => ++count};
  
  }
const c = makeCounter();
console.log(c.inc());
console.log(c.inc()); 
console.log(c.inc());
console.log(c.get());


function makeAdder(x){
    return (y) => x+y;

}

const add5 = makeAdder(5);
console.log(add5(3))
console.log(add5(10))

function createGreeter(greeting){
    return (name) => '${greeting}, ${name}!'
} 
const hi = createGreeter("Hello");
console.log(hi("Dan"))

function bankAccount(initialBalance){

    return () => { deposit, withdraw, getBalance }
}
