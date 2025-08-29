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
exports.capitalDetailsController = void 0;
const generalInformationContract_1 = require("../contract/generalInformationContract");
const capitalDetailsService_1 = require("../services/capitalDetailsService");
const financialRecordService_1 = require("../services/financialRecordService");
const createCapitalDetails = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = generalInformationContract_1.capitalAndFinancialRecordSchema.parse(req.body);
        const capitalRecord = data.capitalRecord;
        const financialRecord = data.financialRecord;
        // Process capital records
        const resultData = yield Promise.all(capitalRecord.map((record) => __awaiter(void 0, void 0, void 0, function* () {
            const { generalInformationId } = record, rest = __rest(record, ["generalInformationId"]);
            const newCapitalDetails = yield (0, capitalDetailsService_1.createCapitalDetailsService)(Object.assign(Object.assign({}, rest), { generalInformation: { connect: { id: generalInformationId } } }));
            return newCapitalDetails; // Return each new capital detail
        })));
        console.log("resultData :", resultData);
        const financialResult = yield Promise.all(financialRecord.map((record) => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const { generalInformationId } = record, rest = __rest(record, ["generalInformationId"]);
                const newFinancialRecord = yield (0, financialRecordService_1.createFinancialRecordService)(Object.assign(Object.assign({}, rest), { generalInformation: { connect: { id: generalInformationId } } }));
                return newFinancialRecord;
            }
            catch (err) {
                console.log("error", err);
                res.status(500).json({ message: err });
                return null;
            }
        })));
        console.log("financialResult :", financialResult);
        res.status(201).json({ data: Object.assign(Object.assign({}, resultData), financialResult) });
    }
    catch (error) {
        console.log(error, "error");
        res.status(500).json({ message: error.message });
    }
});
// Get a business plan by ID
const getCapitalDetails = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id, generalInformationId, limit = 10, page = 1 } = req.query;
        console.log(req.query, "qry");
        const take = Number(limit);
        const skip = Number(limit) * (Number(page) - 1);
        const where = {
            id: id ? Number(id) : undefined,
            generalInformationId: generalInformationId
                ? Number(generalInformationId)
                : undefined,
        };
        const result = yield (0, capitalDetailsService_1.getCapitalDetailsService)(where, take, skip);
        const financialResult = yield (0, financialRecordService_1.getFinancialRecordService)(where, take, skip);
        if (!result) {
            res
                .status(404)
                .json({ message: "Capital record not found" });
            return;
        }
        res.status(200).json({ data: { capital: result, financial: financialResult } });
    }
    catch (error) {
        console.log("error :", error.message);
        res.status(500).json({ message: "Error creating capital and financial record" });
    }
});
const updateCapitalDetails = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = parseInt(req.params.id, 10);
        const data = req.body;
        const result = yield (0, capitalDetailsService_1.updateCaptialDetailsService)(id, data);
        if (!result) {
            res.status(404).json({ message: "Business plan not found" });
            return;
        }
        res.status(200).json({ data: result });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.capitalDetailsController = {
    createCapitalDetails,
    getCapitalDetails,
    updateCapitalDetails,
};
