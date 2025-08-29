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
exports.businessPlanController = void 0;
// controller/businessPlanController.js
// const businessPlanService = require('../services/businessPlanService');
const generalInformationContract_1 = require("../contract/generalInformationContract");
const businessPlanService_1 = require("../services/businessPlanService");
const otherInformationService_1 = require("../services/otherInformationService");
// Create a new business plan
const createBusinessPlanController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const _a = generalInformationContract_1.createBusinessPlanAndOtherInformationSchema.parse(req.body), { otherInformationAboutDisabledPerson } = _a, data = __rest(_a, ["otherInformationAboutDisabledPerson"]);
        const result = yield (0, businessPlanService_1.createBusinessPlan)(data);
        const { generalInformationId } = otherInformationAboutDisabledPerson, rest = __rest(otherInformationAboutDisabledPerson, ["generalInformationId"]);
        const otherInformation = yield (0, otherInformationService_1.createOtherInformationService)(Object.assign(Object.assign({}, rest), { generalInformation: { connect: { id: generalInformationId } } }));
        res.status(201).json({
            data: Object.assign(Object.assign({}, result), { otherInformationAboutDisabledPerson: otherInformation }),
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Get a business plan by ID
const getBusinessPlanController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id, page = 1, limit = 10, generalInformationId } = req.query;
        const take = Number(limit);
        const skip = Number(limit) * (Number(page) - 1);
        const where = {
            id: id ? Number(id) : undefined,
            generalInformationId: generalInformationId
                ? Number(generalInformationId)
                : undefined,
        };
        const result = yield (0, businessPlanService_1.getBusinessPlan)(where, take, skip);
        const otherResult = yield (0, otherInformationService_1.getOtherInformationService)(where, take, skip);
        if (!result) {
            res.status(404).json({ message: "Business plan not found" });
            return;
        }
        res.status(200).json({
            data: {
                businessPlan: result,
                otherInformationAboutDisabledPerson: otherResult,
            },
        });
    }
    catch (error) {
        console.log("error :", error.message);
        res.status(500).json({
            message: error.message,
        });
    }
});
// Update a business plan by ID
const updateBusinessPlanController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = parseInt(req.params.id, 10);
        const data = req.body;
        const result = yield (0, businessPlanService_1.updateBusinessPlan)(id, data);
        if (!result) {
            res
                .status(404)
                .json({ success: false, message: "Business plan not found" });
            return;
        }
        res.status(200).json({ data: result });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.businessPlanController = {
    createBusinessPlanController,
    getBusinessPlanController,
    updateBusinessPlanController,
};
