"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const disabledPersonController_1 = require("../controllers/disabledPersonController");
const router = (0, express_1.Router)();
router.post("/", disabledPersonController_1.disabledPersonController.createDisabledPerson);
// router.post("/", autenticate, disabledPersonController.createDisabledPerson);
router.get("/", 
// autenticate,
disabledPersonController_1.disabledPersonController.getAllDisabledPersonsByGeneralInformationId);
// router.get("/:id", autenticate, disabledPersonController.getDisabledPersonById);
router.get("/:id", disabledPersonController_1.disabledPersonController.getDisabledPersonById);
exports.default = router;
