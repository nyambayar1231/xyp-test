const express = require('express');
const XypService = require('../services/xypService');

function createXypRouter(xypService = new XypService()) {
  const router = express.Router();

  /**
   * @swagger
   * /api/xyp/get-citizen-info:
   *   post:
   *     summary: Get citizen info by regnum
   *     description: Retrieves citizen information using regnum
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/RegnumRequest'
   *     responses:
   *       200:
   *         description: Citizen information retrieved successfully
   *       400:
   *         description: Missing required fields
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.post('/get-citizen-info', async (req, res) => {
    try {
      const { regnum } = req.body;

      if (!regnum) {
        return res
          .status(400)
          .json({ error: 'Missing required field: regnum' });
      }

      const result = await xypService.getCitizenInfoByRegnum(regnum);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * @swagger
   * /api/xyp/get-legal-entity-general-info:
   *   post:
   *     summary: Get legal entity info by regnum
   *     description: Retrieves legal entity information using regnum
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/RegnumLegalEntityRequest'
   *     responses:
   *       200:
   *         description: Legal entity information retrieved successfully
   *       400:
   *         description: Missing required fields
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.post('/get-legal-entity-general-info', async (req, res) => {
    try {
      const { legalEntityNumber, regnum } = req.body;

      if (!legalEntityNumber || !regnum) {
        return res.status(400).json({
          error: 'Missing required fields: legalEntityNumber, regnum',
        });
      }

      const result = await xypService.getLegalEntityGeneralInfo(
        legalEntityNumber,
        regnum,
      );
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * @swagger
   * /api/xyp/get-legal-entity-info-with-regnum:
   *   post:
   *     summary: Get legal entity info with regnum
   *     description: Retrieves legal entity information using regnum
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/RegnumLegalEntityRequest'
   *     responses:
   *       200:
   *         description: Legal entity information retrieved successfully
   *       400:
   *         description: Missing required fields
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.post('/get-legal-entity-info-with-regnum', async (req, res) => {
    try {
      const { legalEntityNumber, regnum } = req.body;

      if (!legalEntityNumber || !regnum) {
        return res.status(400).json({
          error: 'Missing required fields: legalEntityNumber, regnum',
        });
      }

      const result = await xypService.getLegalEntityInfoWithRegnum(
        legalEntityNumber,
        regnum,
      );
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  /**
   * @swagger
   * /api/xyp/get-legal-entity-info:
   *   post:
   *     summary: Get legal entity info
   *     description: Retrieves legal entity information using legal entity number
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/LegalEntityNumberRequest'
   *     responses:
   *       200:
   *         description: Legal entity information retrieved successfully
   *       400:
   *         description: Missing required fields
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/ErrorResponse'
   */
  router.post('/get-legal-entity-info', async (req, res) => {
    try {
      const { legalEntityNumber } = req.body;

      if (!legalEntityNumber) {
        return res.status(400).json({
          error: 'Missing required fields: legalEntityNumber',
        });
      }

      const result = await xypService.getLegalEntityInfo(legalEntityNumber);
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
}

module.exports = createXypRouter;
