"use strict";
// controllers/assessedNeedController.js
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
exports.remove = exports.update = exports.getAssitanceDetailController = exports.create = void 0;
const generalInformationContract_1 = require("../contract/generalInformationContract");
const assistanceDetailsService_1 = require("../services/assistanceDetailsService");
const confirmationService_1 = require("../services/confirmationService");
const externalSupportService_1 = require("../services/externalSupportService");
const familyLoseService_1 = require("../services/familyLoseService");
const geoLocationService_1 = require("../services/geoLocationService");
const create = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { externalSupport, geoLocation, familyLoss, confirmation } = generalInformationContract_1.externalSupportAndFamilyLossSchema.parse(req.body);
        const newExternlaSupport = yield Promise.all(externalSupport.map((item) => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const { generalInformationId } = item, rest = __rest(item, ["generalInformationId"]);
                return yield (0, externalSupportService_1.createExternalSupportService)(Object.assign(Object.assign({}, rest), { generalInformation: { connect: { id: generalInformationId } } }));
            }
            catch (error) {
                console.log("error :", error.message);
                res.status(500).json({ message: "Error creating expernal support" });
            }
        })));
        const newFamilyLoss = yield Promise.all(familyLoss.map((item) => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const { generalInformationId } = item, rest = __rest(item, ["generalInformationId"]);
                return yield (0, familyLoseService_1.createFamilyLoseService)(Object.assign(Object.assign({}, rest), { generalInformation: { connect: { id: generalInformationId } } }));
            }
            catch (err) {
                console.log("error", err);
                res.status(500).json({ error: err });
            }
        })));
        const { generalInformationId } = geoLocation, geoLocationItem = __rest(geoLocation, ["generalInformationId"]);
        const newGeoLocation = yield (0, geoLocationService_1.createGeoLocationService)(Object.assign(Object.assign({}, geoLocationItem), { generalInformation: { connect: { id: geoLocation.generalInformationId } } }));
        const newconfirmation = yield Promise.all(confirmation.map((item) => __awaiter(void 0, void 0, void 0, function* () {
            try {
                const { generalInformationId } = item, rest = __rest(item, ["generalInformationId"]);
                return yield (0, confirmationService_1.createConfirmationService)(Object.assign(Object.assign({}, rest), { generalInformation: { connect: { id: generalInformationId } } }));
            }
            catch (err) {
                console.log("error", err);
                res.status(500).json({ error: err });
            }
        })));
        res.status(201).json({
            externalSupport: newExternlaSupport,
            familyLoss: newFamilyLoss,
            confirmation: newconfirmation,
            geoLocation: newGeoLocation,
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.create = create;
const getAssitanceDetailController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id, generalInformationId, limit = 10, page = 1 } = req.query;
        const take = Number(limit);
        const skip = Number(limit) * (Number(page) - 1);
        const where = {
            id: id ? Number(id) : undefined,
            generalInformationId: generalInformationId
                ? Number(generalInformationId)
                : undefined,
        };
        const result = yield (0, externalSupportService_1.getExternalSupportService)(where, take, skip);
        const geolocation = yield (0, geoLocationService_1.getGeoLocationService)(where, take, skip);
        const familyLoss = yield (0, familyLoseService_1.getFamilyLoseService)(where, take, skip);
        const confirmation = yield (0, confirmationService_1.getConfirmationService)(where, take, skip);
        res.status(200).json({
            externalSupport: result,
            geoLocation: geolocation,
            familyLoss: familyLoss,
            confirmation: confirmation,
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.getAssitanceDetailController = getAssitanceDetailController;
const update = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const data = req.body;
        const result = yield (0, assistanceDetailsService_1.updateAssitanceDetails)(Number(id), data);
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.update = update;
const remove = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        yield (0, assistanceDetailsService_1.deleteAssitanceDetails)(Number(id));
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.remove = remove;
