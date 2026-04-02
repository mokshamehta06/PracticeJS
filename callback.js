let callback=()=>{
  console.log("this is callback")
}
let xyz =(callback)=>{
  console.log("this is xyz")
  callback()
}

xyz(callback)