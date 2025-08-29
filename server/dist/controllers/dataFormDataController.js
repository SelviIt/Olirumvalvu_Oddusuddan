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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
const dataFormContract_1 = require("../contract/dataFormContract");
const generalInformationService_1 = require("../services/generalInformationService");
const createFormDataController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const _a = dataFormContract_1.GeneralInformationSchema.parse(req.body), { disabledPerson, informationProvider, familyLoss, financialRecord, otherInformationAboutDisabledPerson, capitalRecord, externalSupport, geoLocation, businessPlan, confirmation, familyMembers, address } = _a, rest = __rest(_a, ["disabledPerson", "informationProvider", "familyLoss", "financialRecord", "otherInformationAboutDisabledPerson", "capitalRecord", "externalSupport", "geoLocation", "businessPlan", "confirmation", "familyMembers", "address"]);
    try {
        const exsistingPerson = yield generalInformationService_1.generalInformationService.getGeneralInformationById(undefined, rest.codeNo);
        if (exsistingPerson) {
            res.status(500).json("Person With Same Code Already Exist");
            return;
        }
        const generalInformation = generalInformationService_1.generalInformationService.createGeneralInformation(Object.assign(Object.assign({}, rest), { address: address, familyMembers: familyMembers, informationProvider: informationProvider }));
    }
    catch (error) {
        console.log("error", error);
        res.status(500).json(error);
    }
});
