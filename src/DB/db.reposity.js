export class DBREPOSITY{
    nmodel
    constructor(model){
       this.nmodel=model 
    }
     async create(item){
    return await  this.nmodel.insertOne(item)
    }
    async update(filter,newData,options={}){
        return await  this.nmodel.findOneAndUpdate(filter,newData,options)
    }
   async getOne(filter,projection={},options={}){
        return await this.nmodel.findOne(filter,projection,options)
    }
    async getAllData(filter,projection={},options={}){
        return await  this.nmodel.find(filter,projection,options)
    }
 async Delete(filter){
    return  await  this.nmodel.deleteOne(filter,)
 }
 async updateAll(filter,newData,options={}){
    return await this.nmodel.updateMany(filter,newData,options)
 }
 async deleteAndFind(filter,options={}){
    return await this.nmodel.findOneAndDelete(filter,options)
 }
  async DeleteAll(filter,options={}){
    return  await  this.nmodel.deleteMany(filter,options)
 }
}