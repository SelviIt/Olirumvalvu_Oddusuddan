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
exports.dropdownController = void 0;
const dropdownService_1 = require("../services/dropdownService");
exports.dropdownController = {
    getAllDropdowns: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { page, limit, search, filterType, itemType } = req.query;
            const dropdowns = yield dropdownService_1.dropdownService.getAllDropdowns({
                page: page ? Number(page) : 1,
                limit: limit ? Number(limit) : 10,
                filterType: filterType,
                search: search,
                itemType: itemType,
            });
            res.json(dropdowns);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    getDropdownById: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { id } = req.params;
            const dropdown = yield dropdownService_1.dropdownService.getDropdownById(Number(id));
            res.json(dropdown);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    createDropdown: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { itemName, itemType, filterType } = req.body;
            const dropdown = yield dropdownService_1.dropdownService.createDropdown(itemName, itemType, filterType);
            res.status(201).json(dropdown);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    updateDropdown: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { id } = req.params;
            const { itemName, itemType, filterType, isActive } = req.body;
            const dropdown = yield dropdownService_1.dropdownService.updateDropdown(Number(id), itemName, itemType, filterType, isActive);
            res.json(dropdown);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
    deleteDropdown: (req, res) => __awaiter(void 0, void 0, void 0, function* () {
        try {
            const { id } = req.params;
            yield dropdownService_1.dropdownService.deleteDropdown(Number(id));
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }),
};
