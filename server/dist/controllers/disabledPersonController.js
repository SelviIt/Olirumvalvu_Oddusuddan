"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.disabledPersonController = void 0;
const generalInformationContract_1 = require("../contract/generalInformationContract");
const disabledPersionService_1 = require("../services/disabledPersionService");
exports.disabledPersonController = {
    createDisabledPerson: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const data = generalInformationContract_1.createDisabledPersonSchema.parse(req.body);
            const disabledPerson = yield disabledPersionService_1.disabledPersonService.create(data);
            res.json(disabledPerson);
        }
        catch (error) {
            console.log("error :", error.message);
            res.status(500).json({ message: "Error creating disabled person data" });
        }
    }),
    getAllDisabledPersonsByGeneralInformationId: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { generalInformationId } = req.query;
            const disabledPersons = yield disabledPersionService_1.disabledPersonService.getAll(Number(generalInformationId !== null && generalInformationId !== void 0 ? generalInformationId : 0));
            res.status(200).json(disabledPersons);
        }
        catch (error) {
            res.status(500).json(error.message);
        }
    }),
    getDisabledPersonById: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { id } = req.params;
            const disabledPersons = yield disabledPersionService_1.disabledPersonService.getById(Number(id));
            res.status(200).json(disabledPersons);
        }
        catch (error) {
            res.status(500).json(error.message);
        }
    })
};
