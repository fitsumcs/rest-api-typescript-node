//Rest Principle Comes 

import { Router } from "express";

import { getItems, getItemById, createItem, updateItem,deleteItem } from "../controllers/item.controller";
import { validate  } from "../middelware/validate.middleware";
import { CreateItemSchema, UpdateItemSchema } from "../schema/item.schema";

const router = Router();

/**
 * @openapi
 * /items:
 *   get:
 *     summary: Get all items
 *     description: Returns a list of all items
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             example:
 *               - id: "101"
 *                 name: "Laptop"
 *                 isInStore: true
 *                 amountInStore: 7
 *               - id: "102"
 *                 name: "Mouse"
 *                 isInStore: true
 *                 amountInStore: 30
 */
router.get("/", getItems);                                                //List of Items
/**
 * @openapi
 * /items/{id}:
 *   get:
 *     summary: Get item by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Success
 *         content:
 *           application/json:
 *             example:
 *               id: "101"
 *               name: "Laptop"
 *               isInStore: true
 *               amountInStore: 7
 */
router.get("/:id", getItemById);                                          //Get Item by Id
/**
 * @openapi
 * /items:
 *   post:
 *     summary: Create item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               isInStore:
 *                 type: boolean
 *               amountInStore:
 *                 type: number
 *     responses:
 *       201:
 *         description: Item created
 *         content:
 *           application/json:
 *             example:
 *               id: "103"
 *               name: "Keyboard"
 *               isInStore: true
 *               amountInStore: 20
 */
router.post("/", validate(CreateItemSchema), createItem);                 //Create Item
/**
 * @openapi
 * /items/{id}:
 *   put:
 *     summary: Update item by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               isInStore:
 *                 type: boolean
 *               amountInStore:
 *                 type: number
 *     responses:
 *       200:
 *         description: Item updated
 *         content:
 *           application/json:
 *             example:
 *               id: "103"
 *               name: "Mechanical Keyboard"
 *               isInStore: true
 *               amountInStore: 18
 */
router.put("/:id", validate(UpdateItemSchema), updateItem);               //Update Item
/**
 * @openapi
 * /items/{id}:
 *   delete:
 *     summary: Delete item by id
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Item deleted
 */
router.delete("/:id", deleteItem);                                        //Delete Item


export default router
