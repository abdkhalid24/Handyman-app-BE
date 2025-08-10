const Provider = require("../models/Provider")

const categoriesList = async (res, res) => {
    try {
        const provider = await Provider.find(req.body)
        res.send(provider)
    }
    catch (error) {
        const provider = await Provider.find(req.body)
        if (!provider) {
            console.log('There is no list')
        }
    }   
}


module.exports = {
    categoriesList,
}