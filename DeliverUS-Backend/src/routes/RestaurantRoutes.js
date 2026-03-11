import OrderController from '../controllers/OrderController.js'
import ProductController from '../controllers/ProductController.js'
import RestaurantController from '../controllers/RestaurantController.js'
import RestaurantMiddleware from '../middlewares/RestaurantMiddleware.js'
import RestaurantValidation from '../controllers/validation/RestaurantValidation.js'
import { handleValidation } from '../middlewares/ValidationMiddleware.js'
import { isLoggedIn, hasRole } from '../middlewares/AuthMiddleware.js'
import { handleFileUpload } from '../middlewares/FileUploadMiddleware.js'

const loadFileRoutes = function (app) {
  app.route('/restaurants')
    .get(
      RestaurantController.index)
    .post(
    // TODO: Add needed middlewares
      isLoggedIn,
      hasRole('owner'),
      handleFileUpload(['image'], process.env.RESTAURANT_FOLDER),
      RestaurantValidation.create,
      handleValidation,
      RestaurantController.create)
  app.route('/restaurants/:restaurantId')
    .get(
    // TODO: Add needed middlewares
      handleFileUpload(['image'], process.env.RESTAURANT_FOLDER),
      RestaurantController.show)
    .put(
    // TODO: Add needed middlewares
      isLoggedIn,
      hasRole('owner'),
      handleFileUpload(['image'], process.env.RESTAURANT_FOLDER),
      RestaurantValidation.update,
      handleValidation,
      RestaurantMiddleware.checkRestaurantOwnership,
      RestaurantController.update)
    .delete(
    // TODO: Add needed middlewares
      isLoggedIn,
      hasRole('owner'),
      RestaurantMiddleware.checkRestaurantOwnership,
      RestaurantController.destroy)

  app.route('/restaurants/:restaurantId/orders')
    .get(
    // TODO: Add needed middlewares
      isLoggedIn,
      hasRole('owner'),
      handleFileUpload(['image'], process.env.RESTAURANT_FOLDER),
      RestaurantMiddleware.checkRestaurantOwnership,
      OrderController.indexRestaurant)

  app.route('/restaurants/:restaurantId/products')
    .get(
    // TODO: Add needed middlewares
      handleFileUpload(['image'], process.env.RESTAURANT_FOLDER),
      ProductController.indexRestaurant)

  app.route('/restaurants/:restaurantId/analytics')
    .get(
    // TODO: Add needed middlewares
      isLoggedIn,
      hasRole('owner'),
      handleFileUpload(['image'], process.env.RESTAURANT_FOLDER),
      RestaurantMiddleware.checkRestaurantOwnership,
      OrderController.analytics)
}
export default loadFileRoutes
