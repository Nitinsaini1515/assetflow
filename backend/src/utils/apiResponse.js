class apiResponse {
  constructor(statuscode,message= "sucess",data){
    this.statuscode = statuscode
    this.data = data,
    this.message= message
  }
}

export default apiResponse