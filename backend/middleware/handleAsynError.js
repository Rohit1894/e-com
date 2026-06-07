export default (myErrorFun)=>{
    return (err, req, res, next) => {
        myErrorFun(err, req, res, next);
    }
}