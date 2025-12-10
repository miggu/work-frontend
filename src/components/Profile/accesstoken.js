const JWT_TOKEN = "JWT_TOKEN";

const accesstoken = {
  set: token => {
    const object = { value: token, timestamp: new Date().getTime() };
    window.localStorage.setItem(JWT_TOKEN, JSON.stringify(object));
  }
  get: token => {
    const object = JSON.parse( window.localStorage.getItem(JWT_TOKEN))
  
    checkValidity(object.timestamp)


  }


};





var object = JSON.parse(localStorage.getItem("key")),
    dateString = object.timestamp,
    now = new Date().getTime().toString();

compareTime(dateString, now); //to implement




const checkValidity({timestamp}) => {

return 

}