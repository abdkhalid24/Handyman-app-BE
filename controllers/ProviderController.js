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

const categoryRequests = async (req, res) => {
    try {
        const provider = await Provider.find(req.body.categories)
        res.send(provider)
    }
    catch (error) {
        console.log(error)
    }

}

const singleRequest = async (req, res) => {
    try {
        const provider = await Provider.findById(req.params.id).populate(
            "userId",
            "firstName email"
        )
        res.send(provider)
    }
    catch (error) {
        console.log(error)
    }
}

module.exports = {
    categoriesList,
    categoryRequests,
    singleRequest
}