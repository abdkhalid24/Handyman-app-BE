const router = require("express").Router()
const controller = require("../controllers/ProviderController")

router.get('/categories', controller.categoriesList)
router.get('/view/requests', controller.categoryRequests)
router.get('/request', controller.singleRequest)

module.exports = router
