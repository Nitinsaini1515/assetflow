const asyncHnadler = (asyncHnadler)=>{
return (req,res,next)=>{
  Promise.resolve(asyncHnadler(req,res,next))
  .catch(error=>next(error))
}
}
