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
exports.generalInformationController = void 0;
const generalInformationContract_1 = require("../contract/generalInformationContract");
const generalInformationService_1 = require("../services/generalInformationService");
exports.generalInformationController = {
    createGeneralInformation: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { codeNo, groupName, evaluationDate, evaluatorName, headOfHousehold, address, informationProvider, familyMembers, } = generalInformationContract_1.createGeneralInformationSchema.parse(req.body);
            const generalInformation = yield generalInformationService_1.generalInformationService.createGeneralInformation({
                codeNo,
                groupName,
                evaluationDate,
                evaluatorName,
                headOfHousehold,
                address,
                informationProvider,
                familyMembers,
            });
            res.json(generalInformation);
        }
        catch (error) {
            console.log("error :", error.message);
            res.status(500).json({ message: "Error creating general information" });
        }
    }),
    getGeneralInformation: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { page, limit, search, groupName, codeNo } = req.query;
            const users = yield generalInformationService_1.generalInformationService.getAllGeneralInformation({
                page: page ? Number(page) : 1,
                limit: limit ? Number(limit) : 10,
                groupName: groupName,
                search: search,
                codeNo: codeNo,
            });
            res.json(users);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    getGeneralInformationById: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { id } = req.params;
            const generalInformation = yield generalInformationService_1.generalInformationService.getGeneralInformationById(Number(id));
            res.status(200).json(generalInformation);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    getGeneralInformationByQuery: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { id } = req.query;
            const generalInformation = yield generalInformationService_1.generalInformationService.getGeneralInformationById(Number(id));
            res.status(200).json(generalInformation);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
};
