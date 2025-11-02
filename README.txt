
This microservices scaffold was auto-generated from your uploaded project.

Location: /mnt/data/backend_foodly_microservices

Services created:
{
  "api-gateway": "api-gateway",
  "auth-service": "auth-service",
  "food-service": "food-service",
  "order-service": "order-service",
  "rating-service": "rating-service"
}

Files copied into services (sample):

== api-gateway ==

== auth-service ==
- auth-service/backend_foodly-master/controllers/authController.js
- auth-service/backend_foodly-master/controllers/userController.js
- auth-service/backend_foodly-master/models/User.js
- auth-service/backend_foodly-master/node_modules/@firebase/database/dist/node-esm/src/core/AuthTokenProvider.d.ts
- auth-service/backend_foodly-master/node_modules/@firebase/database/dist/node-esm/src/core/operation/AckUserWrite.d.ts
- auth-service/backend_foodly-master/node_modules/@firebase/database/dist/src/core/AuthTokenProvider.d.ts
- auth-service/backend_foodly-master/node_modules/@firebase/database/dist/src/core/operation/AckUserWrite.d.ts
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/auth-api-request.d.ts
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/auth-api-request.js
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/auth-config.d.ts
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/auth-config.js
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/auth-namespace.d.ts
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/auth-namespace.js
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/auth.d.ts
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/auth.js
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/base-auth.d.ts
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/base-auth.js
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/user-import-builder.d.ts
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/user-import-builder.js
- auth-service/backend_foodly-master/node_modules/firebase-admin/lib/auth/user-record.d.ts

== food-service ==
- food-service/backend_foodly-master/controllers/categoryController.js
- food-service/backend_foodly-master/controllers/foodController.js
- food-service/backend_foodly-master/controllers/restaurantController.js
- food-service/backend_foodly-master/models/Category.js
- food-service/backend_foodly-master/models/Food.js
- food-service/backend_foodly-master/models/Restaurant.js
- food-service/backend_foodly-master/routes/category.js
- food-service/backend_foodly-master/routes/food.js
- food-service/backend_foodly-master/routes/restaurant.js

== order-service ==
- order-service/backend_foodly-master/controllers/cartController.js
- order-service/backend_foodly-master/controllers/orderController.js
- order-service/backend_foodly-master/models/Cart.js
- order-service/backend_foodly-master/models/Order.js
- order-service/backend_foodly-master/node_modules/@firebase/database-compat/dist/database-compat/test/order.test.d.ts
- order-service/backend_foodly-master/node_modules/@firebase/database-compat/dist/database-compat/test/order_by.test.d.ts
- order-service/backend_foodly-master/node_modules/@firebase/database-compat/dist/node-esm/database-compat/test/order.test.d.ts
- order-service/backend_foodly-master/node_modules/@firebase/database-compat/dist/node-esm/database-compat/test/order_by.test.d.ts
- order-service/backend_foodly-master/node_modules/@google-cloud/firestore/build/src/order.d.ts
- order-service/backend_foodly-master/node_modules/@google-cloud/firestore/build/src/order.js
- order-service/backend_foodly-master/node_modules/fast-xml-parser/src/xmlbuilder/orderedJs2Xml.js
- order-service/backend_foodly-master/node_modules/fast-xml-parser/src/xmlparser/OrderedObjParser.js
- order-service/backend_foodly-master/node_modules/lodash/orderBy.js
- order-service/backend_foodly-master/node_modules/lodash/_baseOrderBy.js
- order-service/backend_foodly-master/node_modules/lodash/_reorder.js
- order-service/backend_foodly-master/node_modules/lodash/fp/orderBy.js
- order-service/backend_foodly-master/node_modules/mongodb/lib/bulk/ordered.js
- order-service/backend_foodly-master/node_modules/mongodb/lib/bulk/ordered.js.map
- order-service/backend_foodly-master/node_modules/mongodb/lib/bulk/unordered.js
- order-service/backend_foodly-master/node_modules/mongodb/lib/bulk/unordered.js.map

== rating-service ==
- rating-service/backend_foodly-master/controllers/ratingController.js
- rating-service/backend_foodly-master/models/Rating.js
- rating-service/backend_foodly-master/node_modules/socks/docs/migratingFromV1.md
- rating-service/backend_foodly-master/routes/rating.js

Shared middleware copied: 0 files

To run:
1. Inspect each service, update server.js and package.json dependencies.
2. Run `docker-compose up --build` from the microservices folder (requires Docker).
  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"